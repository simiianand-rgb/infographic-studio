#!/usr/bin/env node
/* accent-text-check.mjs — contrast of text against what is ACTUALLY painted behind it.
   Added 2026-12-19. Why it exists: audit.mjs reads the CSS background of an element's ancestors,
   so it (a) misses text drawn on an SVG accent fill (bone numerals on butter, ~1.1:1, passed) and
   (b) false-alarms on text inside a gradient highlighter swipe (reported 1.12:1 where the swipe
   actually sits behind the letters). This check renders the page, then for every visible text
   element samples the real pixels inside its box FROM A SECOND SCREENSHOT WITH ALL TEXT HIDDEN (so a
   background close to the text colour is still measured, the first version's blind spot), groups them into colour bins, and measures the
   text colour against every background bin that covers a meaningful share of the box. So a swipe
   that covers only half the letter height fails, and a full swipe passes.

   Usage:  node scripts/accent-text-check.mjs <file.html> [--json]
   Exit 1 if any text fails. Standalone on purpose: audit.mjs has uncommitted edits from another
   session; wiring this in as an audit check is staged in plans/PROPOSAL_accent-text-check_2026-12-19.md.

   Thresholds (WCAG AA): 4.5:1, or 3:1 for large text (>= 24px, or >= 18.66px bold).
   A background bin counts when it covers >= 18% of the non-glyph pixels in the text box. */
import puppeteer from "puppeteer";
import path from "path";
import { pathToFileURL } from "url";

const file = process.argv[2];
const asJson = process.argv.includes("--json");
if (!file) { console.error("usage: node scripts/accent-text-check.mjs <file.html> [--json]"); process.exit(2); }

const browser = await puppeteer.launch({ headless: "new" });
const page = await browser.newPage();
await page.setViewport({ width: 1200, height: 900, deviceScaleFactor: 1 });
await page.goto(pathToFileURL(path.resolve(file)).href, { waitUntil: "networkidle0" });
await page.evaluate(() => document.fonts.ready);
await page.waitForFunction(() => window.__drawn === true || document.readyState === "complete", { timeout: 8000 }).catch(() => {});
await new Promise(r => setTimeout(r, 400));

const canvasEl = await page.$(".canvas") || await page.$("body");
const box = await canvasEl.boundingBox();

// 1. collect every visible text element with its colour, size and box
const items = await page.evaluate(() => {
  const rgb = s => { const m = s.match(/[\d.]+/g); return m ? m.slice(0, 3).map(Number) : null; };
  return [...document.querySelectorAll("*")].filter(el => {
    if (el.closest("defs, script, style, title, head")) return false;
    if (![...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) return false;
    const cs = getComputedStyle(el);
    if (cs.visibility === "hidden" || cs.display === "none" || +cs.opacity === 0) return false;
    const r = el.getBoundingClientRect(); return r.width > 2 && r.height > 2;
  }).flatMap(el => { const cs = getComputedStyle(el);
    const col = rgb(el instanceof SVGElement ? cs.fill : cs.color); if (!col) return [];
    const base = { size: parseFloat(cs.fontSize) || 0, bold: (+cs.fontWeight || 400) >= 700, col };
    // one box per LINE of each own text node (a Range), not the element's union box: a wrapped
    // headline's union box spans every background its lines sit on and would always look mixed.
    const out = [];
    for (const n of el.childNodes) {
      if (n.nodeType !== 3 || !n.textContent.trim()) continue;
      const rg = document.createRange(); rg.selectNodeContents(n);
      const rects = [...rg.getClientRects()].filter(r => r.width > 2 && r.height > 2);
      const use = rects.length ? rects : [el.getBoundingClientRect()];
      for (const r of use) out.push({ ...base, text: n.textContent.trim().slice(0, 40), r: { x: r.left, y: r.top, w: r.width, h: r.height } });
    }
    return out; });
});

// 2. hide all text and screenshot what is painted UNDER it (fills, swipes, ground, texture)
await page.addStyleTag({ content: `*{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important}
  text,tspan{fill:transparent!important;stroke:transparent!important}` });
await new Promise(r => setTimeout(r, 150));
const png = await page.screenshot({ clip: box, encoding: "base64" });

// 3. measure each text colour against every background colour covering >= 18% of its box
const res = await page.evaluate(async (png, box, items) => {
  const img = new Image(); img.src = "data:image/png;base64," + png; await img.decode();
  const c = document.createElement("canvas"); c.width = img.width; c.height = img.height;
  const g = c.getContext("2d"); g.drawImage(img, 0, 0);
  const lum = ([r, gg, b]) => { const f = x => { x /= 255; return x <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4; };
    return .2126 * f(r) + .7152 * f(gg) + .0722 * f(b); };
  const ratio = (a, b) => { const [h, l] = [lum(a), lum(b)].sort((x, y) => y - x); return (h + .05) / (l + .05); };
  const hex = a => "#" + a.map(v => Math.round(v).toString(16).padStart(2, "0")).join("");
  const out = [];
  for (const it of items) {
    const x0 = Math.max(0, Math.floor(it.r.x - box.x)), y0 = Math.max(0, Math.floor(it.r.y - box.y));
    const w = Math.min(c.width - x0, Math.ceil(it.r.w)), h = Math.min(c.height - y0, Math.ceil(it.r.h));
    if (w < 2 || h < 2) continue;
    const d = g.getImageData(x0, y0, w, h).data; const bins = new Map(); let n = 0;
    for (let i = 0; i < d.length; i += 4) {
      const p = [d[i], d[i + 1], d[i + 2]], k = p.map(v => v >> 4).join(",");
      const b = bins.get(k) || { n: 0, s: [0, 0, 0] }; b.n++; b.s = b.s.map((v, j) => v + p[j]); bins.set(k, b); n++;
    }
    const bgs = [...bins.values()].filter(b => b.n / n >= .18).map(b => ({ c: b.s.map(v => v / b.n), share: b.n / n }));
    if (!bgs.length) continue;
    const need = (it.size >= 24 || (it.bold && it.size >= 18.66)) ? 3 : 4.5;
    const worst = bgs.map(b => ({ ...b, r: ratio(it.col, b.c) })).sort((a, b) => a.r - b.r)[0];
    out.push({ text: it.text, color: hex(it.col), bg: hex(worst.c), share: +worst.share.toFixed(2),
      ratio: +worst.r.toFixed(2), need, pass: worst.r >= need });
  }
  return out;
}, png, box, items);

await browser.close();
const fails = res.filter(r => !r.pass);
if (asJson) console.log(JSON.stringify({ file, checked: res.length, fails }, null, 1));
else {
  console.log(`accent-text-check  ${path.basename(file)}  ${res.length} text elements  ${fails.length ? "FAIL" : "PASS"}`);
  for (const f of fails) console.log(`  ✗ "${f.text}"  ${f.color} on ${f.bg} (${Math.round(f.share * 100)}% of the box)  ${f.ratio}:1 < ${f.need}:1`);
}
process.exit(fails.length ? 1 : 0);
