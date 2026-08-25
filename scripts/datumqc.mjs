/* datumqc.mjs — the register gate for DATUM.
   Usage: node scripts/datumqc.mjs <path-to-html> [--json]

   Sibling to audit.mjs (the poster linter) and figqc.mjs (the figure gate).
   Each gate has one job. This one asks a single question: does this artifact obey
   the DATUM register bible, brand/datum.md §3–§21?

   Why it is a separate file and not a branch inside audit.mjs: audit.mjs is
   canvas-shaped. It requires a .canvas, enforces the 1080×1350 S3 poster law and
   scores margins against a fixed frame. DATUM artifacts are PAGE-shaped — landing
   pages, documents, decks — with no canvas at all. Bolting the register into a
   poster linter would have meant disabling half of it on every run.

   Detection: the artifact must carry class "dat" on a root element.
   Ground comes from the modifier: .dat = BONE, .dat.dark = FOREST, .dat.graphite = GRAPHITE.

   Exit 0 pass · 1 fail · 2 could not run.
*/
import puppeteer from "puppeteer";
import path from "path";
import { pathToFileURL } from "url";

/* ---------- the register, as data. Mirrors brand/datum.md §5. ---------- */
const GROUNDS = {
  bone: {
    label: "BONE",
    surfaces: ["#f4efe2", "#fbf8f1", "#fffdf9"],
    ink: { ink: "#08261d", "ink-2": "#1c3d33", dim: "#6d766f", gold: "#7d5f18", jade: "#26705a", alarm: "#b8503f" },
    flourish: ["#d5aa52", "#69c2a2"],   // §4 display-flourish only on this ground
    hoverOpacity: 0.45,
  },
  forest: {
    label: "FOREST",
    surfaces: ["#041914", "#08271f", "#0d3529", "#113f31"],
    ink: { ink: "#f2efe4", "ink-2": "#c9d3cb", dim: "#8fa39a", gold: "#e6c173", jade: "#7fd4b4", alarm: "#e8887a" },
    flourish: [],
    hoverOpacity: 0.55,
  },
  graphite: {
    label: "GRAPHITE",
    surfaces: ["#1a1a1a", "#242424", "#2e2e2e", "#393939"],
    ink: { ink: "#f2efe4", "ink-2": "#d4d1c8", dim: "#8fa39a", gold: "#e6c173", jade: "#7fd4b4", alarm: "#e8887a" },
    flourish: [],
    hoverOpacity: 0.55,
  },
};

/* §3.2 two families and no third. Mono is permitted for code only. */
const ALLOWED_FAMS = ["Instrument Serif", "Inter"];
/* §7 never blended. These belong to KEEL and must not appear on any ground. */
// "Editorial Today" and "Casual Human" joined this list 2026-08-25 when they became KEEL faces
// (the body serif and the hand). A KEEL face in a DATUM artifact is a register violation, and this
// list is the only thing that catches it - a new KEEL face that is not added here passes silently.
const KEEL_FAMS = ["Bricolage Grotesque", "Editorial Today", "Fraunces", "Archivo Black", "Casual Human", "Caveat", "Shantell Sans", "Libre Caslon Text", "Space Grotesk"];

/* §8 four radii, not ten. 50% is the marker circle. */
const RADII = [0, 4, 11, 14];
const PILL_MIN = 99;

/* §13 the tracking curve. [minSize, maxSize, targetEm] */
const TRACK = [
  [60, 99999, -0.035],   // NOT Infinity: page.evaluate serializes args as JSON and Infinity -> null,
  [26, 60, -0.02],       // which silently deleted this band and made every display size want 0.
  [13, 26, -0.006],      // §13's 13–16px gap, closed 2026-08-20: reading-adjacent type keeps the body value.
  [0, 13, 0],
];
const TRACK_TOL = 0.006;      // em
const EYEBROW_EM = 0.2;       // §6 signature exception

/* §15 the accent ceiling */
const ACCENT_CEILING = 0.01;  // 1% of painted area
const ACCENT_TARGET = 0.002;  // 0.2% is the target, reported not enforced

/* §12 tier tracking. A DECLARED TIER OUTRANKS THE CURVE: the tier is the rhetorical unit and
   its tracking is part of its identity, so a CLAIM keeps -.035em even when clamp() lands it
   at 54px, where the §13 curve would otherwise ask for -.02em. Precedence added 2026-08-20
   after datumqc surfaced the two laws contradicting each other on the register's own specimen. */
const TIER_TRACK = { claim: -0.035, evidence: -0.03, "label-t": -0.02 };

/* §19 the icon scale */
const ICON_SIZES = [13, 24, 42, 72];
const ICON_STROKES = [1.5, 2];

const near = (a, b, tol) => Math.abs(a - b) <= tol;

async function main() {
  const htmlArg = process.argv[2];
  const asJson = process.argv.includes("--json");
  if (!htmlArg) { console.error("usage: node scripts/datumqc.mjs <html> [--json]"); process.exit(2); }
  const htmlPath = path.resolve(htmlArg);

  const browser = await puppeteer.launch({ headless: "new", args: ["--no-sandbox", "--force-color-profile=srgb"] });
  const checks = [];
  const add = (id, cat, sev, pass, detail, targets = []) => checks.push({ id, category: cat, severity: sev, pass, detail, targets });

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 1200, deviceScaleFactor: 1 });
    await page.goto(pathToFileURL(htmlPath).href, { waitUntil: "networkidle0" });
    await page.evaluate(async () => { if (document.fonts?.ready) await document.fonts.ready; });
    // reveal-on-scroll would hide most of the page from the gate; force the end state
    await page.evaluate(() => document.querySelectorAll(".rv").forEach((e) => e.classList.add("in")));

    const data = await page.evaluate((CFG) => {
      const root = document.querySelector(".dat");
      if (!root) return { ok: false };
      const ground = root.classList.contains("graphite") ? "graphite"
                   : root.classList.contains("dark") ? "forest" : "bone";

      const hex = (s) => {
        const m = String(s).match(/\d+(\.\d+)?/g);
        if (!m) return null;
        if (m.length >= 4 && parseFloat(m[3]) === 0) return null;   // fully transparent
        return "#" + m.slice(0, 3).map((x) => Math.round(+x).toString(16).padStart(2, "0")).join("");
      };
      const out = {
        ok: true, ground,
        docW: document.documentElement.scrollWidth,
        docH: document.documentElement.scrollHeight,
        fams: new Set(), monoNonCode: 0, textInks: {}, sizes: new Set(),
        tracking: [], radii: {}, shadows: [], borders: {}, gradients: 0,
        rasterImgs: [], noiseBg: 0,
        claims: [], evidence: [], labels: [], firstDisplay: null,
        icons: [], heroObjs: 0,
        hoverRules: [], reducedMotion: false, keyframes: [], transitionDurs: new Set(), easings: new Set(),
        tzTokens: 0,
      };

      // ---------- stylesheet-level reads (§16 motion, §20 texture) ----------
      for (const ss of document.styleSheets) {
        let rules; try { rules = ss.cssRules; } catch { continue; }
        const walk = (list) => {
          for (const r of list) {
            if (r.type === 4) { // @media
              if (/prefers-reduced-motion/.test(r.conditionText || "")) out.reducedMotion = true;
              walk(r.cssRules); continue;
            }
            if (r.type === 7) { out.keyframes.push(r.name); continue; }
            if (r.type !== 1) continue;
            const sel = r.selectorText || "";
            if (/:hover/.test(sel)) {
              // §16 hover does one thing: opacity. Anything else is a finding.
              const props = [...r.style].filter((p) => !/^--/.test(p));
              const offenders = props.filter((p) => !/^opacity$/.test(p) && !/^transition/.test(p));
              if (offenders.length) out.hoverRules.push(sel.slice(0, 44) + " → " + offenders.join(","));
            }
            if (/--tz-/.test(r.style.cssText || "")) out.tzTokens++;
          }
        };
        walk(rules);
      }

      // ---------- element walk ----------
      // Accent-dependent measurement is NOT done here: the ground (and therefore the
      // accent pair) is only known after this pass returns. It runs in the second pass.
      const all = root.querySelectorAll("*");

      all.forEach((el) => {
        const cs = getComputedStyle(el);
        const r = el.getBoundingClientRect();
        const tag = el.tagName.toLowerCase();

        // families
        const fam = cs.fontFamily.split(",")[0].replace(/["']/g, "").trim();
        if (fam) out.fams.add(fam);
        if (/mono/i.test(cs.fontFamily) && tag !== "code" && tag !== "pre" && !el.closest("pre,code")) out.monoNonCode++;

        // radii
        if (cs.borderRadius && cs.borderRadius !== "0px") {
          cs.borderRadius.split(/\s+/).forEach((v) => { out.radii[v] = (out.radii[v] || 0) + 1; });
        }
        // shadows — §14 ambient only, zero offset
        if (cs.boxShadow && cs.boxShadow !== "none") {
          const parts = cs.boxShadow.split(/,(?![^(]*\))/);
          parts.forEach((p) => {
            const nums = p.match(/-?\d+(\.\d+)?px/g) || [];
            if (nums.length >= 2) {
              const ox = parseFloat(nums[0]), oy = parseFloat(nums[1]);
              if (Math.abs(ox) > 1.5 || Math.abs(oy) > 1.5) out.shadows.push(`${tag}.${(el.className||"").toString().split(" ")[0]} ${ox}/${oy}px`);
            }
          });
        }
        // borders
        ["borderTopWidth"].forEach((k) => {
          const w = parseFloat(cs[k]);
          if (w > 0 && r.width > 2) out.borders[w + "px"] = (out.borders[w + "px"] || 0) + 1;
        });
        // texture / gradients / photography  §20, §3.4
        if (/gradient/.test(cs.backgroundImage)) out.gradients++;
        if (/url\(/.test(cs.backgroundImage)) {
          const u = cs.backgroundImage;
          if (/feTurbulence|fractalNoise|noise/i.test(u)) out.noiseBg++;
          else if (/\.(png|jpe?g|webp|avif|gif)/i.test(u)) out.rasterImgs.push("bg:" + u.slice(0, 40));
        }
        if (tag === "img") {
          const src = el.currentSrc || el.getAttribute("src") || "";
          if (/\.(png|jpe?g|webp|avif|gif)(\?|$)/i.test(src) || /^data:image\/(png|jpe?g|webp)/i.test(src)) out.rasterImgs.push(src.split("/").pop().slice(0, 34));
        }

        // transitions / easings
        if (cs.transitionDuration && cs.transitionDuration !== "0s") {
          cs.transitionDuration.split(",").forEach((d) => out.transitionDurs.add(d.trim()));
          cs.transitionTimingFunction.split(/,(?![^(]*\))/).forEach((e) => out.easings.add(e.trim()));
        }

        // leaf text
        const kids = el.children.length;
        const txt = (el.textContent || "").trim();
        if (!txt || kids > 0) return;
        if (r.width === 0 || r.height === 0) return;
        const fs = parseFloat(cs.fontSize);
        const col = hex(cs.color);
        out.sizes.add(Math.round(fs));
        if (col) out.textInks[col] = (out.textInks[col] || 0) + 1;

        // §13 tracking curve
        const lsRaw = cs.letterSpacing;
        const ls = lsRaw === "normal" ? 0 : parseFloat(lsRaw);
        const em = ls / fs;
        // A label is uppercase micro-type carrying positive tracking. The eyebrow is the
        // named case; table headers and chips use the same convention. Judge them as labels.
        const upper = cs.textTransform === "uppercase";
        const isLabel = el.classList.contains("eyebrow") || (em > 0.05 && (upper || fs <= 12));
        // §12 outranks §13: a declared tier is judged against its tier token, not the size curve.
        const tier = ["claim", "evidence", "label-t"].find((k) => el.classList.contains(k)
                       || (el.parentElement && el.parentElement.classList.contains(k)));
        if (tier) {
          const want = CFG.tierTrack[tier];
          if (Math.abs(em - want) > CFG.trackTol) {
            out.tracking.push(`${tier.toUpperCase()} ${Math.round(fs)}px ls ${em.toFixed(3)}em (tier wants ${want})`);
          }
        } else if (!isLabel) {
          let target = 0;
          for (const [lo, hi, t] of CFG.track) { if (fs >= lo && fs < hi) { target = t; break; } }
          if (Math.abs(em - target) > CFG.trackTol) {
            out.tracking.push(`${Math.round(fs)}px ls ${em.toFixed(3)}em (want ${target}) "${txt.slice(0, 22)}"`);
          }
        } else if (em < 0.08 || em > 0.28) {
          out.tracking.push(`label ${Math.round(fs)}px ls ${em.toFixed(3)}em (labels track +0.08 to +0.28em)`);
        }
      });

      // ---------- §12 headline tiers ----------
      root.querySelectorAll(".claim").forEach((e) => out.claims.push((e.textContent || "").replace(/\s+/g, " ").trim()));
      root.querySelectorAll(".evidence").forEach((e) => out.evidence.push((e.textContent || "").trim()));
      root.querySelectorAll(".label-t").forEach((e) => out.labels.push((e.textContent || "").replace(/\s+/g, " ").trim().slice(0, 40)));
      const firstDisp = root.querySelector(".claim, .evidence, .label-t");
      out.firstDisplay = firstDisp ? (firstDisp.classList.contains("claim") ? "claim" : firstDisp.classList.contains("evidence") ? "evidence" : "label-t") : null;

      // ---------- §17 hero object ----------
      out.heroObjs = root.querySelectorAll(".hero-obj").length;

      // ---------- §19 icons ----------
      root.querySelectorAll(".ico, svg.ico").forEach((el) => {
        const r = el.getBoundingClientRect();
        const cs = getComputedStyle(el);
        const first = el.querySelector("*");
        const sw = first ? parseFloat(getComputedStyle(first).strokeWidth) : parseFloat(cs.strokeWidth);
        out.icons.push({ w: Math.round(r.width), sw: Number.isFinite(sw) ? sw : null });
      });

      out.fams = [...out.fams];
      out.sizes = [...out.sizes].sort((a, b) => a - b);
      out.transitionDurs = [...out.transitionDurs];
      out.easings = [...out.easings];
      return out;
    }, { track: TRACK, trackTol: TRACK_TOL, eyebrowEm: EYEBROW_EM, tierTrack: TIER_TRACK });

    if (!data.ok) {
      console.error("datumqc: no element with class \"dat\" found — this is not a DATUM artifact.\n" +
                    "         Wrap the root in <div class=\"dat\">, <div class=\"dat dark\"> or <div class=\"dat graphite\">.");
      process.exit(2);
    }

    // the page evaluation needed the ground's accents, which we only know after detection.
    // re-run the accent-dependent pass now that the ground is known.
    const G = GROUNDS[data.ground];
    const data2 = await page.evaluate((acc) => {
      const root = document.querySelector(".dat");
      const hex = (s) => { const m = String(s).match(/\d+(\.\d+)?/g); if (!m) return null; if (m.length >= 4 && parseFloat(m[3]) === 0) return null; return "#" + m.slice(0,3).map(x=>Math.round(+x).toString(16).padStart(2,"0")).join(""); };
      const set = new Set(acc.map((s) => s.toLowerCase()));
      const isAcc = (h) => h && set.has(h.toLowerCase());
      let area = 0; const fills = []; const bodyText = []; let heroChromatic = 0;
      root.querySelectorAll("*").forEach((el) => {
        const cs = getComputedStyle(el), r = el.getBoundingClientRect(), tag = el.tagName.toLowerCase();
        const bg = hex(cs.backgroundColor);
        const swatch = el.hasAttribute("data-swatch") || el.closest("[data-swatch]");
        if (isAcc(bg) && r.width > 0) { if (!swatch) area += r.width * r.height; if (!swatch && r.width * r.height > 4000) fills.push(`${tag}.${(el.className||"").toString().split(" ")[0]} ${Math.round(r.width)}×${Math.round(r.height)}`); }
        const bc = hex(cs.borderTopColor), bw = parseFloat(cs.borderTopWidth);
        if (isAcc(bc) && bw > 0) area += 2 * (r.width + r.height) * bw;
        if (el.ownerSVGElement) {
          const f = hex(cs.fill), s = hex(cs.stroke);
          if (isAcc(f) || isAcc(s)) {
            try { const b = el.getBBox(); area += isAcc(f) ? b.width*b.height : 2*(b.width+b.height)*(parseFloat(cs.strokeWidth)||1); } catch {}
            if (el.closest(".hero-obj")) heroChromatic++;
          }
        }
        const kids = el.children.length, txt = (el.textContent||"").trim();
        if (!txt || kids > 0 || r.width === 0) return;
        const col = hex(cs.color), fs = parseFloat(cs.fontSize);
        if (isAcc(col)) { area += txt.length * fs * fs * 0.32; if (txt.length > 60) bodyText.push(txt.slice(0,40)); }
      });
      return { area, fills, bodyText, heroChromatic,
               docArea: document.documentElement.scrollWidth * document.documentElement.scrollHeight };
    }, [G.ink.gold, G.ink.jade]);

    /* ================= CHECKS ================= */

    // ---- ground ----
    add("ground-detected", "ground", "info", true, `${G.label} (.dat${data.ground === "bone" ? "" : "." + (data.ground === "forest" ? "dark" : "graphite")})`);
    const surfaceSet = new Set(G.surfaces);
    const inkSet = new Set(Object.values(G.ink).concat(G.flourish));
    const strayInks = Object.keys(data.textInks).filter((h) => !inkSet.has(h) && !surfaceSet.has(h));
    add("ink-on-register", "ground", "hard", strayInks.length === 0,
      strayInks.length ? `${strayInks.length} text colour(s) off the ${G.label} ink set` : `all text ink on the ${G.label} set`,
      strayInks.slice(0, 6));
    const black = Object.keys(data.textInks).filter((h) => ["#000000", "#010101", "#111111", "#222222"].includes(h));
    add("no-black-ink", "ground", "hard", black.length === 0, black.length ? `neutral black used as text: ${black.join(" ")}` : "ink is never neutral black (§3.1)");

    // ---- type ----
    const strayFams = data.fams.filter((f) => f && !ALLOWED_FAMS.includes(f) && !/mono|ui-monospace|SFMono|Menlo|Consolas/i.test(f) && !/^(serif|sans-serif|system-ui|-apple-system|Georgia|monospace)$/i.test(f));
    add("two-families", "type", "hard", strayFams.length === 0,
      strayFams.length ? `third family present: ${strayFams.join(", ")}` : "Instrument Serif + Inter only (§3.2)", strayFams);
    const keel = data.fams.filter((f) => KEEL_FAMS.includes(f));
    add("never-blend-keel", "type", "hard", keel.length === 0 && data.tzTokens === 0,
      keel.length || data.tzTokens ? `KEEL material present: ${[...keel, data.tzTokens ? `${data.tzTokens} --tz- token rules` : ""].filter(Boolean).join(", ")}` : "no KEEL fonts or --tz- tokens (§7)");
    add("mono-code-only", "type", "soft", data.monoNonCode === 0, data.monoNonCode ? `${data.monoNonCode} monospace element(s) outside code` : "mono confined to code (§3.2)");

    // §13 the tracking curve — the flagship rule
    add("tracking-curve", "type", "hard", data.tracking.length === 0,
      data.tracking.length ? `${data.tracking.length} value(s) off the curve (§13)` : "every tracking value on the curve (§13)",
      data.tracking.slice(0, 8));

    // §13 the empty middle
    const middle = data.sizes.filter((s) => s > 21 && s < 26);
    add("empty-middle", "type", "soft", middle.length === 0,
      middle.length ? `type at ${middle.join(", ")}px sits in the 21–26px gap` : "nothing between 21 and 26px (§13)");

    // ---- §12 headline tiers ----
    const badClaims = data.claims.filter((t) => t && !/[.?]$/.test(t));
    add("claim-is-a-sentence", "tiers", "hard", badClaims.length === 0,
      badClaims.length ? `${badClaims.length} CLAIM(s) not a complete sentence ending in a period (§12)` : `${data.claims.length} CLAIM(s), all complete sentences (§12)`,
      badClaims.map((t) => `"${t.slice(0, 46)}"`).slice(0, 5));
    const wordyEvidence = data.evidence.filter((t) => /[A-Za-z]{3,}/.test(t.replace(/^(k|m|bn|x)$/i, "")));
    add("evidence-is-numerals", "tiers", "hard", wordyEvidence.length === 0,
      wordyEvidence.length ? `${wordyEvidence.length} EVIDENCE tier value(s) contain words; the tier is numerals only (§12)` : "EVIDENCE tier is numerals only (§12)",
      wordyEvidence.map((t) => `"${t.slice(0, 24)}"`).slice(0, 5));
    // §12 amended 2026-08-20: the hero obeys the same speech-act test as any headline. Whether a
    // given hero is a definition or a thesis is a reading of the sentence, not a property of the
    // DOM, so this reports and asks. It never scores.
    add("hero-tier", "tiers", "info", true,
      data.firstDisplay === "claim" ? "hero takes CLAIM. §12: correct if the hero makes the argument; use LABEL if it defines what the thing is"
      : data.firstDisplay ? `hero takes ${data.firstDisplay.toUpperCase().replace("-T","")}. §12: correct if the hero defines what the thing is`
      : "no display tier in the hero");

    // ---- §8 / §18 geometry ----
    const strayRadii = Object.keys(data.radii).filter((v) => {
      if (v.endsWith("%")) return parseFloat(v) !== 50;
      const n = parseFloat(v);
      return !(RADII.includes(n) || n >= PILL_MIN);
    });
    add("four-radii", "geometry", "hard", strayRadii.length === 0,
      strayRadii.length ? `radii off the set {0,4,11,14,pill,50%}: ${strayRadii.join(" ")}` : "four radii, not ten (§8)", strayRadii.slice(0, 8));
    const heavyBorders = Object.keys(data.borders).filter((v) => { const n = parseFloat(v); return n > 1 && !near(n, 2, 0.01) && !near(n, 2.5, 0.01); });
    add("hairline-borders", "geometry", "soft", heavyBorders.length === 0,
      heavyBorders.length ? `border widths beyond 1px hairline / 2px rule / 2.5px marker ring: ${heavyBorders.join(" ")}` : "borders are hairline (§8)");

    // ---- §14 elevation ----
    add("ambient-shadow-only", "elevation", "hard", data.shadows.length === 0,
      data.shadows.length ? `${data.shadows.length} directional shadow(s); §14 permits ambient only (zero offset)` : "no directional shadows (§14)",
      data.shadows.slice(0, 5));

    // ---- §15 accent budget ----
    const ratio = data2.docArea ? data2.area / data2.docArea : 0;
    add("accent-ceiling", "accent", "hard", ratio < ACCENT_CEILING,
      `gold+jade ≈ ${(ratio * 100).toFixed(3)}% of painted area (ceiling ${ACCENT_CEILING * 100}%, target ${ACCENT_TARGET * 100}%)`);
    add("accent-not-a-fill", "accent", "hard", data2.fills.length === 0,
      data2.fills.length ? `accent used as a large fill; §15 bans panel and button fills` : "accent never a panel or button fill (§15)",
      data2.fills.slice(0, 5));
    add("accent-not-body-text", "accent", "hard", data2.bodyText.length === 0,
      data2.bodyText.length ? `accent colouring running text` : "accent never colours body text (§15)", data2.bodyText.slice(0, 3));

    // ---- §16 motion ----
    add("reduced-motion", "motion", "hard", data.reducedMotion, data.reducedMotion ? "prefers-reduced-motion honoured (§16)" : "no prefers-reduced-motion block (§16)");
    add("hover-opacity-only", "motion", "hard", data.hoverRules.length === 0,
      data.hoverRules.length ? `${data.hoverRules.length} :hover rule(s) change more than opacity (§16)` : "hover does one thing: opacity (§16)",
      data.hoverRules.slice(0, 5));
    add("one-entrance", "motion", "soft", data.keyframes.length <= 1,
      data.keyframes.length > 1 ? `${data.keyframes.length} @keyframes: ${data.keyframes.join(", ")}. §16 permits one entrance primitive` : "one entrance primitive (§16)");
    const easeOk = data.easings.some((e) => /0\.19,\s*1,\s*0\.22,\s*1/.test(e)) || data.easings.length === 0;
    add("register-easing", "motion", "soft", easeOk,
      easeOk ? "easeOutExpo cubic-bezier(.19,1,.22,1) in use (§16)" : `easings present but not the register curve: ${data.easings.slice(0, 3).join(" · ")}`);

    // ---- §17 hero object ----
    add("one-hero-object", "hero", "soft", data.heroObjs <= 1,
      data.heroObjs === 0 ? "no hero object. §21: restraint only reads as restraint when there is something to withhold from"
                          : data.heroObjs === 1 ? "one hero object (§17)" : `${data.heroObjs} hero objects; §17 permits one`);
    add("hero-achromatic", "hero", "hard", data2.heroChromatic === 0,
      data2.heroChromatic ? `hero object carries ${data2.heroChromatic} accent-coloured mark(s); §17 requires it achromatic` : "hero object is achromatic (§17)");

    // ---- §3.4 / §20 texture and imagery ----
    add("zero-photographs", "texture", "hard", data.rasterImgs.length === 0,
      data.rasterImgs.length ? `${data.rasterImgs.length} raster image(s); §3.4 is inline SVG only` : "zero photographs, inline SVG only (§3.4)",
      data.rasterImgs.slice(0, 5));
    add("no-gradient", "texture", "hard", data.gradients === 0,
      data.gradients ? `${data.gradients} gradient(s); §20 bans them on this register` : "no gradients (§20)");
    add("no-grain", "texture", "hard", data.noiseBg === 0,
      data.noiseBg ? `${data.noiseBg} noise/grain overlay(s); grain is KEEL's signature (§20)` : "flat ground, depth carried optically (§20)");

    // ---- §19 icons ----
    const badIconSize = data.icons.filter((i) => i.w && !ICON_SIZES.some((s) => near(i.w, s, 1.5)));
    add("icon-scale", "icons", "soft", badIconSize.length === 0,
      data.icons.length === 0 ? "no .ico elements" :
      badIconSize.length ? `${badIconSize.length} icon(s) off the {13,24,42,72} scale: ${badIconSize.map(i=>i.w+"px").slice(0,6).join(" ")}` : `${data.icons.length} icon(s) on the scale (§19)`);
    const badStroke = data.icons.filter((i) => i.sw && !ICON_STROKES.some((s) => near(i.sw, s, 0.26)));
    add("icon-stroke", "icons", "soft", badStroke.length === 0,
      badStroke.length ? `${badStroke.length} icon(s) off the 1.5/2px stroke: ${badStroke.map(i=>i.sw).slice(0,6).join(" ")}` : "constant optical stroke (§19, inferred rule)");

    /* ================= score ================= */
    const hard = checks.filter((c) => c.severity === "hard" && !c.pass);
    const soft = checks.filter((c) => c.severity === "soft" && !c.pass);
    let score = 100 - soft.length * 5;
    if (hard.length) score = Math.min(score, 55) - (hard.length - 1) * 8;
    score = Math.max(0, score);
    const pass = hard.length === 0 && score >= 95;

    const report = { file: path.basename(htmlPath), register: "DATUM", ground: G.label, score, pass,
                     accentPct: +(ratio * 100).toFixed(3), hardFails: hard.map((c) => c.id), softFails: soft.map((c) => c.id), checks };

    if (asJson) console.log(JSON.stringify(report, null, 2));
    else {
      const ic = { hard: "✗", soft: "!", info: "·" };
      console.log(`\n  DATUM QC  ${report.file}   ground: ${G.label}`);
      console.log(`  ${pass ? "PASS" : "FAIL"}   score ${score}/100   ${hard.length} hard · ${soft.length} soft\n`);
      for (const cat of [...new Set(checks.map((c) => c.category))]) {
        console.log(`  ${cat.toUpperCase()}`);
        for (const c of checks.filter((c) => c.category === cat)) {
          console.log(`    ${c.pass ? "✓" : ic[c.severity]} ${c.id}: ${c.detail}`);
          if (!c.pass && c.targets?.length) for (const t of c.targets) console.log(`        → ${t}`);
        }
      }
      console.log("");
    }
    process.exit(pass ? 0 : 1);
  } finally {
    await browser.close();
  }
}

main().catch((e) => { console.error("datumqc failed:", e.message); process.exit(2); });
