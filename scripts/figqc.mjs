// Static + bbox gate for hand-authored SVG figures.
// Ports the two checks that actually found defects in the Hardeep corpus:
// clipping against the viewBox, and text-over-text collision.
import puppeteer from 'puppeteer';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// The size floors are DATA, not code. Vendored copy, pinned by bible-data/SOURCES.json;
// the Infographic Bible in simi-os is upstream and wins on conflict.
// Check freshness with: python3 bible-data/repin.py --check
const SURFACES_JSON = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../bible-data/Infographic-Bible_Surfaces_v1.json');
let FLOORS = {}, WORDS = {}, FAMILY = {};
try {
  const doc = JSON.parse(fs.readFileSync(SURFACES_JSON, 'utf8'));
  for (const s of doc.surfaces) {
    if (s.min_glyph_pct != null) FLOORS[s.id] = s.min_glyph_pct;
    if (s.label_word_budget != null) WORDS[s.id] = s.label_word_budget;
    FAMILY[s.id] = s.family;
  }
  // legacy S1..S4 still resolve, so older files keep working
  for (const [k, v] of Object.entries(doc.legacy_alias || {})) {
    const id = String(v).split(' ')[0];
    if (FLOORS[id] != null) { FLOORS[k] = FLOORS[id]; WORDS[k] = WORDS[id]; FAMILY[k] = FAMILY[id]; }
  }
  if (Object.keys(FLOORS).length === 0) throw new Error('taxonomy parsed but carries no glyph floors');
} catch (e) {
  // This used to warn and carry on. A gate that cannot find its law does not pass
  // the figure, it fails the run: a silent "floors are OFF" is how an undersized
  // label ships looking audited. See bible-data/SOURCES.json for why this is vendored.
  console.error('FAIL  the surface taxonomy is unreadable, so the glyph floors cannot be enforced.');
  console.error(`      wanted: ${SURFACES_JSON}`);
  console.error(`      cause:  ${e.message}`);
  console.error('      fix:    python3 bible-data/repin.py --pull');
  process.exit(2);
}

const file = process.argv[2];
const MARGIN = 8;        // units of air required inside the frame
// His 25% calibration was for two-line Caveat labels, whose ascenders and descenders
// make boxes overlap while the glyphs never meet. These labels are single-line tracked
// caps with no such slop, so any real overlap is a real defect.
const COLLIDE = 0.02;
const CONFIRM = 0.005;

const b = await puppeteer.launch({ headless: 'new' });
const p = await b.newPage();
await p.setViewport({ width: 1000, height: 1000 });
await p.goto('file://' + file, { waitUntil: 'load' });
await p.evaluate(() => document.fonts.ready);
await new Promise(r => setTimeout(r, 900));

const report = await p.evaluate((MARGIN, COLLIDE, CONFIRM, FLOORS, WORDS, FAMILY) => {
  const out = [];
  document.querySelectorAll('.plate svg').forEach((svg, si) => {
    const vb = svg.getAttribute('viewBox');
    if (!vb) return;
    const [vx, vy, vw, vh] = vb.split(/\s+/).map(Number);
    const id = svg.closest('.plate').previousElementSibling?.innerText?.trim().slice(0, 34)
      || `svg#${si + 1}`;
    const issues = [];
    const boxes = [];
    svg.querySelectorAll('text').forEach(t => {
      const bb = t.getBBox();
      boxes.push({ t: t.textContent.trim().slice(0, 26), bb });
      if (bb.x < vx + MARGIN) issues.push(`CLIP left  "${t.textContent.trim().slice(0,24)}" x=${bb.x.toFixed(1)}`);
      if (bb.y < vy + MARGIN) issues.push(`CLIP top   "${t.textContent.trim().slice(0,24)}" y=${bb.y.toFixed(1)}`);
      if (bb.x + bb.width > vx + vw - MARGIN)
        issues.push(`CLIP right "${t.textContent.trim().slice(0,24)}" right=${(bb.x+bb.width).toFixed(1)} of ${vx+vw}`);
      if (bb.y + bb.height > vy + vh - MARGIN)
        issues.push(`CLIP bot   "${t.textContent.trim().slice(0,24)}" bottom=${(bb.y+bb.height).toFixed(1)} of ${vy+vh}`);
    });
    for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
      const a = boxes[i].bb, c = boxes[j].bb;
      const ow = Math.min(a.x + a.width, c.x + c.width) - Math.max(a.x, c.x);
      const oh = Math.min(a.y + a.height, c.y + c.height) - Math.max(a.y, c.y);
      if (ow <= 0 || oh <= 0) continue;
      const frac = (ow * oh) / Math.min(a.width * a.height, c.width * c.height);
      if (frac >= COLLIDE) issues.push(`COLLIDE ${(frac*100).toFixed(0)}% "${boxes[i].t}" / "${boxes[j].t}"`);
      else if (frac >= CONFIRM) issues.push(`near    ${(frac*100).toFixed(0)}% "${boxes[i].t}" / "${boxes[j].t}"`);
    }
    // text struck by its own line: sample points along each path and see if any
    // land inside a label's box. Defect class 1, the one a bbox-only pass misses.
    const strokes = [...svg.querySelectorAll('g:not([opacity]) path, g:not([opacity]) rect, g:not([opacity]) circle, g:not([opacity]) ellipse')];
    boxes.forEach(({ t, bb }) => {
      const pad = 2;
      for (const el of strokes) {
        const len = el.getTotalLength ? (() => { try { return el.getTotalLength(); } catch { return 0; } })() : 0;
        if (!len) {
          let eb; try { eb = el.getBBox(); } catch { continue; }
          continue;
        }
        const steps = Math.min(400, Math.max(24, Math.round(len / 4)));
        for (let k = 0; k <= steps; k++) {
          const pt = el.getPointAtLength((k / steps) * len);
          if (pt.x > bb.x - pad && pt.x < bb.x + bb.width + pad &&
              pt.y > bb.y - pad && pt.y < bb.y + bb.height + pad) {
            issues.push(`ON-STROKE "${t}" at (${pt.x.toFixed(0)},${pt.y.toFixed(0)})`);
            return;
          }
        }
      }
    });

    // dead paper: how much empty band on each side of all drawn content
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    svg.querySelectorAll('path,rect,circle,ellipse,line,text').forEach(el => {
      let bb; try { bb = el.getBBox(); } catch { return; }
      if (!bb.width && !bb.height) return;
      minX = Math.min(minX, bb.x); maxX = Math.max(maxX, bb.x + bb.width);
      minY = Math.min(minY, bb.y); maxY = Math.max(maxY, bb.y + bb.height);
    });
    // A declared swatch is a zoom crop of one mark, not a figure. Composition rules
    // (dead paper, balance, aspect) do not apply; clipping and collision still do.
    const swatch = svg.hasAttribute('data-swatch');
    const air = { l: minX - vx, r: vx + vw - maxX, t: minY - vy, b: vy + vh - maxY };
    const dead = Object.entries(air).filter(([, v]) => v > 60).map(([k, v]) => `${k}=${v.toFixed(0)}`);
    if (!swatch && dead.length) issues.push(`DEAD PAPER ${dead.join(' ')}`);
    if (!swatch && Math.abs(air.l - air.r) > 26) issues.push(`UNBALANCED l=${air.l.toFixed(0)} r=${air.r.toFixed(0)}`);
    const aspect = vh / vw;

    // Aspect is NOT a hard fail. The 0.73 constant is a print law: it exists because a figure
    // taller than 0.73 of its width cannot hold its type inside a 6x9 book page. Simi has no
    // book page. S3 is 4:5, aspect 1.25, so a flat 0.73 gate fails every social card by
    // construction. Reported for awareness only.
    if (!swatch && aspect > 0.73) issues.push(`note    aspect ${aspect.toFixed(2)}, taller than the print constant 0.73 (not a fail off-print)`);

    // What replaces it. A tall frame at a fixed phone width gives more vertical room and exactly
    // the same horizontal room, so vertical formats buy MORE labels, never LONGER ones.
    // Short labels stacked. Thresholds are starting values, not yet calibrated.
    if (!swatch) boxes.forEach(({ t, bb }) => {
      const pct = (bb.width / vw) * 100;
      if (pct > 75) issues.push(`LABEL TOO WIDE ${pct.toFixed(0)}% of frame "${t}" (stack it, do not widen it)`);
      else if (pct > 55) issues.push(`near    label ${pct.toFixed(0)}% of frame "${t}", consider stacking`);
    });

    // The glyph floor, per surface. Read from the surface taxonomy, never hardcoded.
    // Declare with data-surface="<surface id>" (or a legacy S1..S4). Absent means essay-inline.
    const surface = svg.getAttribute('data-surface') || 'essay-inline';
    const floor = FLOORS[surface];
    if (!swatch && floor == null && svg.hasAttribute('data-surface'))
      issues.push(`UNKNOWN SURFACE "${surface}" is not in the taxonomy`);
    if (!swatch && floor != null) {
      const rect = svg.getBoundingClientRect();
      const perPx = rect.width ? vw / rect.width : 1;   // user units per screen px
      let wordCount = 0;
      svg.querySelectorAll('text').forEach(t => {
        wordCount += t.textContent.trim().split(/\s+/).filter(Boolean).length;
        const fsPx = parseFloat(getComputedStyle(t).fontSize) || 0;
        const pct = ((fsPx * perPx) / vw) * 100;
        if (pct < floor)
          issues.push(`GLYPH FLOOR ${pct.toFixed(2)}% under ${floor}% for ${surface} "${t.textContent.trim().slice(0,22)}"`);
      });
      const budget = WORDS[surface];
      if (budget && wordCount > budget * 1.5)
        issues.push(`WORD BUDGET ${wordCount} label words against a budget of ${budget} for ${surface}`);
      else if (budget && wordCount > budget)
        issues.push(`near    ${wordCount} label words, budget ${budget} for ${surface}`);
    }
    out.push({ id, vb, aspect: +aspect.toFixed(2), surface, family: FAMILY[surface] || '?', issues });
  });
  return out;
}, MARGIN, COLLIDE, CONFIRM, FLOORS, WORDS, FAMILY);

await b.close();

let fails = 0;
for (const r of report) {
  const hard = r.issues.filter(i => !i.startsWith('near') && !i.startsWith('note'));
  if (hard.length) fails += hard.length;
  console.log(`\n${hard.length ? "FAIL" : " ok "}  ${r.id}  [${r.vb}] aspect ${r.aspect}  ${r.surface} (${r.family})`);
  r.issues.forEach(i => console.log('        ' + i));
}
console.log(`\n${report.length} figures, ${fails} hard issues`);
process.exit(fails ? 1 : 0);
