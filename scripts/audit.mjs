/* audit.mjs — the design linter for the Infographic Studio.
   Usage: node scripts/audit.mjs <path-to-html> [--json]
   Loads the HTML headless, detects the MODE (sharp KEEL poster, hand-drawn, tactile, or DATUM),
   and runs categorized checks: canvas/margins, spacing, fonts, color/contrast,
   layout integrity (overflow/clipping), alignment, anti-slop, density.
   Prints a scored, human-readable report (or JSON with --json). Exit 0 if pass.
   Enforces references/visual-principles.md. Work in progress: add a check, add a law.
   DATUM note: this is the POSTER linter. The REGISTER gate is scripts/datumqc.mjs and owns
   the doctrine in datum.md §12-§21. Run both on a DATUM artifact; do not duplicate rules.
*/
import puppeteer from "puppeteer";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";

const BRAND_FONTS = {
  // "Editorial Today" is Simi's own licensed serif (2026-08-25) and is now the KEEL BODY face
  // (--tz-body / --r-label), superseding Fraunces. Fraunces stays on every list it was on:
  // superseded, not deleted, so artifacts built before the swap still audit clean.
  // BANNED 2026-08-25, Simi's call: Inter and Space Grotesk. Her words: "completely banned,
  // a huge sign of AI slop." Removed from HER registers below rather than discouraged, so a
  // figure using either FAILS font-allowlist instead of relying on anyone remembering.
  // NOT removed from datum/apas: both are DEFINED as two-faces-and-no-third with Inter as the
  // workhorse, so stripping it there leaves those registers with no body face. Needs her call.
  sharp: ["Bricolage Grotesque", "Libre Caslon Text", "Editorial Today", "Fraunces"],
  // "Casual Human" is Simi's own licensed hand (2026-08-25) and the handwriting source of
  // truth for both hand-bearing modes. Caveat stays alongside it, not under it: Casual Human
  // is unicase with no diacritics, so the sentence-case margin note is still Caveat's job.
  handdrawn: ["Casual Human", "Shantell Sans", "Caveat", "Bricolage Grotesque", "Libre Caslon Text", "Editorial Today", "Fraunces"],
  // MARKER mode (brand/marker.css) is ONE hand doing everything. The short list IS the
  // mode: a second face appearing here would dissolve the only rule the mode has.
  marker: ["Walona Handraw"],
  tactile: ["Bricolage Grotesque", "Editorial Today", "Fraunces", "Casual Human", "Caveat", "Archivo Black", "Cormorant Garamond", "Instrument Serif", "Newsreader", "Walona Handraw"], // Walona = opt-in personality heading (h-personality), admitted 2026-12-19 on Simi's ruling. Cormorant = the Natalie Dawson display serif, admitted to KEEL 2026-12-08 on Simi's ruling
  // DATUM (formerly Forest Green Serif). Invariant 2: two type roles and NO third.
  // Instrument Serif for display, Inter for everything else. Mono is code-only and is
  // deliberately absent here, so a mono label trips the allowlist rather than passing quietly.
  datum: ["Instrument Serif", "Inter"],
  // APAS (registers/apas.css). The brand repo's law is two faces and no third:
  // Inter for everything, one serif for the cinematic moment. Newsreader is the
  // named serif but is not self-hosted, so Playfair Display stands in (the same
  // serif AURUM already uses). JetBrains Mono is RETIRED brand-wide, so mono is
  // deliberately absent and a mono label trips the allowlist rather than passing.
  apas: ["Inter", "Playfair Display"],
};
const GENERIC_FONTS = ["serif", "sans-serif", "monospace", "system-ui", "cursive", "ui-sans-serif", "-apple-system"];
const PALETTE = new Set([
  "#f4f4f4", "#ffffff", "#eaeaea", "#212121", "#1a1a1a", "#555555", "#8c8c90", "#cfcfcf",
  "#292826", "#232220", "#f2f1ec", "#a29c91",
  "#ffb8fc", "#fffa64", "#c3dbff", "#d1f48c", "#d1f864",
  "#9a0103", "#5a0102", "#0a0d27", "#273416", "#441f16", "#4ac88c", "#e0a64a",
  // tactile (tz-) palette
  "#f5f0e6", "#efe8d9", "#211f1b", "#4a453b", "#f6bcd2", "#e491b3", "#aab4f6", "#8b96ef", "#f6e3a2", "#ef9078", "#7c1d1a",
  "#292826", "#232220", "#f2f1ec", "#b9b3a7", "#5b66c4", "#d17aa0", "#bd8f2e",
  // ---- DATUM, all three grounds (brand/datum.md §5). Measured values, not guesses. ----
  "#f4efe2", "#fbf8f1", "#fffdf9", "#08261d", "#1c3d33", "#6d766f", "#7d5f18", "#26705a", "#b8503f",
  "#041914", "#08271f", "#0d3529", "#113f31", "#f2efe4", "#c9d3cb", "#8fa39a", "#e6c173", "#7fd4b4", "#e8887a",
  "#1a1a1a", "#242424", "#2e2e2e", "#393939",
  "#d4d1c8",  // W2, the data-mark level (template-scoped, see gap-rows-graphite)
  // ---- APAS (registers/apas.css). Measured 2026-08-22, both grounds. ----
  // deck black + ladder, ivory + ladder, the rationed marks, the RegOS pop.
  "#0c0b0a", "#1a1815", "#232019", "#141310", "#f1efe5", "#a8a499",
  "#c8962e", "#4fb477", "#d9614c",
  "#fbf9f2", "#fffdf9", "#e6e3d6", "#1b1b1c", "#6e6a5f", "#3c3b36",
  "#7d5f18", "#2a6b45", "#a33322",
  "#7dc6e8", "#2c7fa6",
]);
const MIN_FONT = 15;        // px, hard floor for a POSTER (S2/S3/S4)
// PER-SURFACE FLOOR, derived not invented. The Bible's own arithmetic is
// min_glyph_pct = wanted_glyph_px / deciding_read_px * 100, and its principle is
// to classify by the DECIDING READ rather than the canvas. essay-inline records
// min_glyph_pct 1.76 at a 680px deciding read, and essay-inline-mobile records
// 3.08 at 390 — both resolve to a wanted glyph of ~12px. So an S1 inline figure
// owes 12, not the poster's 15. Native chrome (a timestamp, a reaction count)
// is small BY NATURE, and enlarging it is what makes a real screenshot start
// looking retouched.
const MIN_FONT_BY_SURFACE = { S1: 12 };
const MIN_ACCENT_CONTRAST = 3;  // accent vs GROUND. WCAG 1.4.11 non-text contrast. See visuals.md §13
const SAFE_MARGIN = 30;     // px, warn band
const CLIP_TOL = 2;         // px beyond canvas = clipping
const MAX_TYPE_SIZES = 9;   // distinct font sizes before "no hierarchy" warn
const MAX_SPACING_VALUES = 8;

// ---- luminance / contrast ----
const lin = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
const lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const contrast = (a, b) => { const L1 = lum(a), L2 = lum(b); const hi = Math.max(L1, L2), lo = Math.min(L1, L2); return (hi + 0.05) / (lo + 0.05); };
const toHex = ([r, g, b]) => "#" + [r, g, b].map((x) => x.toString(16).padStart(2, "0")).join("");
const hexToRgb = (h) => { const s = h.replace("#", ""); return [0, 2, 4].map((i) => parseInt(s.slice(i, i + 2), 16)); };

async function main() {
  const htmlArg = process.argv[2];
  const asJson = process.argv.includes("--json");
  if (!htmlArg) { console.error("usage: node scripts/audit.mjs <html> [--json]"); process.exit(1); }
  const htmlPath = path.resolve(htmlArg);

  const browser = await puppeteer.launch({ headless: "new", args: ["--no-sandbox", "--force-color-profile=srgb"] });
  const checks = [];
  const add = (id, category, severity, pass, detail, targets = []) => checks.push({ id, category, severity, pass, detail, targets });

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 2400, deviceScaleFactor: 1 });
    await page.goto(pathToFileURL(htmlPath).href, { waitUntil: "networkidle0" });
    await page.evaluate(async () => { if (document.fonts?.ready) await document.fonts.ready; });
    await page.waitForFunction("window.__drawn === true", { timeout: 3000 }).catch(() => {});

    const data = await page.evaluate((GEN) => {
      const canvas = document.querySelector(".tz-canvas") || document.querySelector(".mk-canvas") || document.querySelector(".hd-canvas") || document.querySelector(".canvas");
      // DATUM declares itself with the register class, so the mode is read rather than inferred.
      const isDatum = !!document.querySelector(".dat") || !!document.querySelector('[data-register="datum"]')
        || !!document.querySelector(".reg-datum");
      // The register-class system (registers/*.css) declares itself on the body:
      // .reg-keel is the tactile register by another name, so it must not fall
      // through to "sharp" and inherit the poster canvas law.
      const isKeelReg = !!document.querySelector(".reg-keel");
      // APAS declares itself the same way DATUM does, by its register class, so
      // the mode is read rather than inferred. It is tested BEFORE the .tz-canvas
      // check because an APAS piece built on a KEEL-structured template still
      // owes APAS's law, not the tactile poster law.
      const isApas = !!document.querySelector(".reg-apas");
      // MARKER declares itself with .mk-canvas, read rather than inferred. It is tested
      // before .hd-canvas because a marker piece built on a hand-drawn template still owes
      // marker's law - one hand, and no accented characters.
      const isMarker = !!document.querySelector(".mk-canvas");
      const mode = isApas ? "apas"
        : isDatum ? "datum"
        : (document.querySelector(".tz-canvas") || isKeelReg) ? "tactile"
        : isMarker ? "marker"
        : (document.querySelector(".hd-canvas") ? "handdrawn" : "sharp");
      // SURFACE, declared not guessed. 1080x1350 is an S3 POSTER law. An S2
      // cover and an S1 inline figure owe different shapes entirely, and a gate
      // that applies one law to every surface fails correct work by
      // construction — the same error the 0.73 print constant made against 4:5
      // cards, and the same one drift_audit.py made before it read the sidecar.
      const surface = canvas ? (canvas.getAttribute("data-surface")
        || document.body.getAttribute("data-surface") || null) : null;
      const out = { mode, surface, hasCanvas: !!canvas };
      if (!canvas) return out;
      const cr = canvas.getBoundingClientRect();
      out.canvas = { x: cr.left, y: cr.top, w: Math.round(cr.width), h: Math.round(cr.height) };
      const footEl = canvas.querySelector(".ig-foot") || canvas.querySelector(".hd-foot")
        || canvas.querySelector(".tz-foot") || canvas.querySelector(".mk-foot") || canvas.querySelector(".foot") || canvas.querySelector(".dat-foot");
      out.hasFooter = !!footEl;

      // ---- K39 · THE EMPTY LENS (declared, never inferred) ----
      // Same pattern as ISOTYPE MODE (visuals.md §9c): a gate cannot infer that a shape is a venn
      // overlap, but it can enforce a DECLARATION. A canvas that says data-lens="empty" must have a
      // lens box published by kleon-marks, must keep every word out of it, and must carry a caption
      // that names it from OUTSIDE. Absent the declaration this costs nothing.
      // ---- K42 · THE CLAIM/ARGUMENT SPLIT (declared, never inferred) ----
      // Law KL5: the claim is drawn, the argument is typeset. The failure mode is not subtle and it is
      // the one that will actually happen: someone sets the body in the display face, or sets the claim
      // at body size, and the split that IS the device quietly collapses into a long paragraph with a
      // bold first line. A gate cannot infer which text is a claim. It can enforce a declaration.
      out.split = null;
      if (canvas.dataset.split === "claim-argument") {
        const pick = (sel) => {
          const el = canvas.querySelector(sel);
          if (!el) return null;
          const cs = getComputedStyle(el);
          return { fam: cs.fontFamily.split(",")[0].replace(/["']/g, "").trim(), fs: parseFloat(cs.fontSize),
                   words: (el.textContent || "").trim().split(/\s+/).filter(Boolean).length };
        };
        out.split = { claim: pick("[data-claim]"), argument: pick("[data-argument]") };
      }

      out.lens = null;
      if (canvas.dataset.lens) {
        const box = (canvas.dataset.lensBox || "").split(",").map(Number);
        const capEl = canvas.querySelector("[data-lens-caption]");
        out.lens = {
          mode: canvas.dataset.lens,
          box: box.length === 4 && box.every(n => Number.isFinite(n)) ? box : null,
          caption: capEl ? (() => { const r = capEl.getBoundingClientRect();
            return { x: r.left - cr.left, y: r.top - cr.top, right: r.right - cr.left, bottom: r.bottom - cr.top }; })() : null,
        };
      }
      out.footer = footEl ? (() => { const r = footEl.getBoundingClientRect(); return { x: r.left - cr.left, y: r.top - cr.top, w: r.width, h: r.height, right: r.right - cr.left, bottom: r.bottom - cr.top }; })() : null;

      // Captured DIRECTLY, not from `texts`, and that is load-bearing. The texts collector drops any
      // element with an element child ("only leaf text"), so a headline containing <br> and a caption
      // containing <b> are both invisible to it — which made the first version of the two checks below
      // a silent no-op that reported PASS. Never scan `texts` for a structural element.
      out.headline = (() => { const h = canvas.querySelector(".h, h1");
        return h ? (h.textContent || "").replace(/\s+/g, " ").trim().slice(0, 240) : null; })();
      // SUBSTRING match on the class name, not an exact selector. `templates/handdrawn-quote` carried
      // `.qeyebrow` — the same element under a different name — and a `.eyebrow, .eye` selector sailed
      // straight past it. A ban that can be dodged by renaming the class is not a ban.
      out.eyebrows = [...canvas.querySelectorAll("*")].filter(el => {
        const c = String(el.className && el.className.baseVal !== undefined ? el.className.baseVal : (el.className || ""));
        return /eyebrow/i.test(c) || /(^|\s)eye(\s|$)/i.test(c) || el.hasAttribute("data-eyebrow");
      }).map(el => `"${(el.textContent || "").replace(/\s+/g, " ").trim().slice(0, 40)}"`);
      // EMBEDDED-ON-A-PAGE (Simi's ruling, 2026-12-08): declared with data-host-bg="#rrggbb" on the canvas or body.
      out.hostBg = canvas.getAttribute("data-host-bg") || document.body.getAttribute("data-host-bg");
      out.allText = (canvas.innerText || "");
      { const cb = getComputedStyle(canvas).backgroundColor, bb = getComputedStyle(document.body).backgroundColor;
        out.groundBg = (cb && !/rgba\(0, 0, 0, 0\)|transparent/.test(cb)) ? cb : bb; }
      out.footers = [...canvas.querySelectorAll(".ig-foot, .foot, footer, [data-footer]")].map(el => (el.textContent || "").replace(/\s+/g, " ").trim().slice(0, 240));
      out.figureCopy = [...canvas.querySelectorAll(".cap, .src, .dek, .sub")].map(el => ({
        cls: String(el.className || "").trim().split(/\s+/)[0],
        text: (el.textContent || "").replace(/\s+/g, " ").trim().slice(0, 52) }));

      const loadedFams = new Set([...document.fonts].filter(f => f.status === "loaded").map(f => f.family.replace(/["']/g, "")));
      const rgb = (s) => {
        if (!s) return null;
        // color-mix() serialises as `color(srgb r g b)` with 0-1 FLOATS, not 0-255 integers.
        // The digit-scrape below reads 0.848 0.848 0.846 as rgb(1,1,1) and reports near-white text
        // as near-black. Caught 2026-08-20 the moment a template used color-mix for a tonal tier;
        // it made a passing figure report 1.42:1. Third colour-parsing bug in this file after the
        // rough.js hex strokes and the HLS saturation issue, so parse the FORM, never scrape digits.
        const cs = s.match(/color\(\s*srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.]+))?/i);
        if (cs) {
          if (cs[4] !== undefined && parseFloat(cs[4]) === 0) return null;
          return [1, 2, 3].map(i => Math.round(Math.max(0, Math.min(1, parseFloat(cs[i]))) * 255));
        }
        const m = s.match(/\d+(\.\d+)?/g); if (!m) return null;
        if (m.length >= 4 && parseFloat(m[3]) === 0) return null;
        return [Math.round(+m[0]), Math.round(+m[1]), Math.round(+m[2])];
      };
      const effBg = (el) => { let n = el; while (n && n !== document.documentElement) { const b = rgb(getComputedStyle(n).backgroundColor); if (b) return b; n = n.parentElement; } return [255, 255, 255]; };

      // leaf text elements
      const texts = [];
      const all = canvas.querySelectorAll("*");
      let shadowCount = 0, gradientCount = 0, emoji = false, monoCount = 0;
      const EMO = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{1F1E6}-\u{1F1FF}]/u;
      const sizes = new Set(); const colors = new Set(); const accents = [];
      all.forEach((el) => {
        const cs = getComputedStyle(el);
        if (cs.boxShadow && cs.boxShadow !== "none") shadowCount++;
        if (/gradient/.test(cs.backgroundImage)) gradientCount++;
        const famRaw = cs.fontFamily.split(",")[0].replace(/["']/g, "").trim();
        if (/mono/i.test(cs.fontFamily)) monoCount++;
        [cs.color, cs.backgroundColor].forEach((c) => { const h = rgb(c); if (h) colors.add("#" + h.map(x => x.toString(16).padStart(2, "0")).join("")); });
        if (el.classList.contains("caslon") || el.classList.contains("accent") || el.classList.contains("hot")) accents.push(el.textContent.trim().slice(0, 20));
        const hasElChild = el.children.length > 0;
        const txt = (el.textContent || "").trim();
        if (!txt) return;
        if (EMO.test(txt)) emoji = true;
        if (hasElChild) return; // only leaf text
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) return;
        const fs = parseFloat(cs.fontSize);
        sizes.add(Math.round(fs));
        const color = rgb(cs.color) || [0, 0, 0];
        const bg = effBg(el);
        const famFirst = famRaw;
        const loaded = loadedFams.has(famFirst);
        texts.push({
          text: txt.slice(0, 34), fs, famFirst,
          // cls + textFull feed the FIGURE COPY LAW and the PICTURE-HEADLINE LAW (2026-08-30).
          // `text` is truncated for display, so a headline check cannot use it.
          cls: String(el.className && el.className.baseVal !== undefined ? el.className.baseVal : (el.className || "")),
          textFull: txt.slice(0, 240),
          isGeneric: GEN.includes(famFirst.toLowerCase()),
          loaded,
          x: r.left - cr.left, y: r.top - cr.top, w: r.width, h: r.height,
          right: r.right - cr.left, bottom: r.bottom - cr.top,
          scrollW: el.scrollWidth, clientW: el.clientWidth,
          color, bg, contrast: (() => { const L1 = 0; return null; })(),
          // EFFECTIVE opacity: this element's opacity times every ancestor's up to the canvas.
          // `opacity` composites the whole subtree, so a value set on a wrapper dims text that
          // declares a perfectly good colour. Without this the linter scores the DECLARED colour
          // and never sees what actually rendered. Feeds the no-opacity-dimming ban (2026-08-20).
          opacity: (() => { let o = 1, n = el;
            while (n && n !== canvas.parentElement) { const v = parseFloat(getComputedStyle(n).opacity);
              if (Number.isFinite(v)) o *= v; n = n.parentElement; }
            return Math.round(o * 1000) / 1000; })(),
        });
      });

      // ---- ACCENT SALIENCE (the VALUE law) ----
      // An accent must beat the GROUND on value, not only on hue. Scoped to NON-TEXT accent
      // surfaces only — highlight fills, card fills, and hand-drawn mark strokes — because text
      // legibility is already covered by the `contrast` check. See visuals.md §13.
      // NOTE: rough.js writes stroke as a HEX attribute, not rgb(), so the rgb() helper above
      // (which just scrapes digits) mangles it into garbage. Parse both forms.
      const parseColor = (s) => {
        if (!s) return null;
        const t = String(s).trim();
        if (t[0] === "#") {
          const h = t.slice(1);
          if (h.length === 3) return [0, 1, 2].map(i => parseInt(h[i] + h[i], 16));
          if (h.length >= 6) return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16));
          return null;
        }
        if (/^rgba?\(/.test(t)) return rgb(t);
        return null;
      };
      const groundRgb = parseColor(getComputedStyle(canvas).backgroundColor) || [255, 255, 255];
      const inkRgb = parseColor(getComputedStyle(canvas).color) || [0, 0, 0];
      const hex = (a) => "#" + a.map(x => x.toString(16).padStart(2, "0")).join("");
      const dist = (a, b) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]);
      const accentSurfaces = [];
      const pushAccent = (color, kind, label) => {
        if (!color || color.some(n => !Number.isFinite(n))) return;
        if (dist(color, groundRgb) < 18) return;   // it IS the ground
        if (dist(color, inkRgb) < 18) return;      // it IS the ink — structure, not an accent
        accentSurfaces.push({ hex: hex(color), rgb: color, kind, label: (label || "").slice(0, 22) });
      };
      // Collect the SVG marks first, so a fill can be credited for a KEYLINE around it.
      const svgMarks = [];
      const MARK_SEL = mode === "datum"
        ? "svg path, svg line, svg ellipse, svg rect, svg circle"
        : ".tz-svg path, .tz-svg line, .tz-svg ellipse, .tz-svg rect, .tz-svg circle";
      canvas.querySelectorAll(MARK_SEL).forEach((el) => {
        // DATUM fills its marks and strokes its rings, so credit BOTH. KEEL only ever strokes.
        const s = el.getAttribute("stroke") || getComputedStyle(el).stroke;
        const tag = el.tagName.toLowerCase();
        const f = (mode === "datum" && tag !== "line") ? el.getAttribute("fill") : null;
        if (f && f !== "none") { const c2 = parseColor(f); if (c2 && c2.every(n => Number.isFinite(n))) {
          const r2 = el.getBoundingClientRect();
          svgMarks.push({ rgb: c2, r: { l: r2.left, t: r2.top, rt: r2.right, b: r2.bottom } }); } }
        if (!s || s === "none") return;
        const c = parseColor(s);
        if (!c || c.some(n => !Number.isFinite(n))) return;
        const r = el.getBoundingClientRect();
        svgMarks.push({ rgb: c, r: { l: r.left, t: r.top, rt: r.right, b: r.bottom } });
      });

      // a) highlighter blocks and accent-filled cards (CSS background).
      //    A pastel fill that cannot pop on its own is still salient if it carries a
      //    high-contrast KEYLINE — the block reads as a shape because its EDGE has the value.
      //    (This is how riso/sticker design works, and it is what lets butter stay butter on cream.)
      canvas.querySelectorAll('[class*="tz-hi"], [class*="tz-card--"], [class*="card--"]').forEach((el) => {
        const fillColor = parseColor(getComputedStyle(el).backgroundColor);
        if (!fillColor) return;
        const er = el.getBoundingClientRect();
        const TOL = 26;
        const keyed = svgMarks.some(m =>
          dist(m.rgb, groundRgb) > 60 &&
          m.r.l <= er.left + TOL && m.r.rt >= er.right - TOL &&
          m.r.t <= er.top + TOL && m.r.b >= er.bottom - TOL);
        const before = accentSurfaces.length;
        pushAccent(fillColor, "fill", el.textContent.trim());
        if (keyed && accentSurfaces.length > before) accentSurfaces[accentSurfaces.length - 1].keyed = true;
      });
      // a2) DATUM paints accents as ordinary CSS backgrounds, with none of KEEL's marker classes,
      //     so scrape every chromatic background. Without this the §4 pair law sees nothing.
      if (mode === "datum") {
        canvas.querySelectorAll("*").forEach((el) => {
          const bg = parseColor(getComputedStyle(el).backgroundColor);
          if (!bg) return;
          const mx = Math.max(...bg), mn = Math.min(...bg);
          if (mx === 0 || (mx - mn) / mx <= 0.18) return;   // neutral: structure, not accent
          pushAccent(bg, "fill", (el.textContent || "").trim());
        });
      }
      // b) hand-drawn mark strokes in the SVG overlay (rough.js writes a stroke attribute)
      svgMarks.forEach(m => pushAccent(m.rgb, "mark", ""));
      // dedupe by hex, keep the first label we saw
      const seenAcc = new Map();
      accentSurfaces.forEach((a) => { if (!seenAcc.has(a.hex)) seenAcc.set(a.hex, a); });
      out.ground = hex(groundRgb);
      out.accentSurfaces = [...seenAcc.values()];

      // ---- DATUM evidence (brand/datum.md). Only gathered when the register declares itself. ----
      if (mode === "datum") {
        const cvs = getComputedStyle(canvas);
        const gold = parseColor(cvs.getPropertyValue("--gold").trim());
        const jade = parseColor(cvs.getPropertyValue("--jade").trim());
        const near = (a, b, tol) => a && b && dist(a, b) <= (tol || 30);
        const fams = new Set(), radii = new Set();
        let italics = [], photos = 0, accentArea = 0, eyebrows = 0;
        // §3.4 zero photographs: an <img> or any url() background is a hard fail.
        photos += canvas.querySelectorAll("img, picture, video").length;
        all.forEach((el) => {
          const cs = getComputedStyle(el);
          if (/url\(/.test(cs.backgroundImage)) photos++;
          const fam = cs.fontFamily.split(",")[0].replace(/["']/g, "").trim();
          const ownsText = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
          if (ownsText && fam && !GEN.includes(fam.toLowerCase())) fams.add(fam);
          // RENDERED, not merely present. A register may legally suppress a
          // component the template carries (DATUM §11 makes eyebrows
          // document-only, so datum.css hides the cover's eyebrow). Counting a
          // display:none element reports something that is not on the artifact.
          // This narrows what the check MEASURES; it does not relax the rule.
          const shown = cs.display !== "none" && cs.visibility !== "hidden"
                        && el.getClientRects().length > 0;
          if (ownsText && shown && cs.fontStyle === "italic") italics.push((el.textContent || "").trim().slice(0, 28));
          ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomLeftRadius", "borderBottomRightRadius"]
            .forEach(k => { const v = Math.round(parseFloat(cs[k]) || 0); if (v > 0) radii.add(v); });
          if (shown && /eyebrow/i.test(el.className || "")) eyebrows++;
          // painted accent: CSS background fills only
          const bgc = parseColor(cs.backgroundColor);
          if (near(bgc, gold) || near(bgc, jade)) { const r = el.getBoundingClientRect(); accentArea += r.width * r.height; }
        });
        // painted accent: SVG fills. Circles get real area, everything else its bounding box.
        canvas.querySelectorAll("svg *").forEach((el) => {
          const f = parseColor(el.getAttribute("fill") || getComputedStyle(el).fill);
          if (!near(f, gold) && !near(f, jade)) return;
          if (el.tagName.toLowerCase() === "circle") {
            const rr = parseFloat(el.getAttribute("r")) || 0; accentArea += Math.PI * rr * rr;
          } else { const r = el.getBoundingClientRect(); accentArea += r.width * r.height; }
        });
        out.datum = {
          gold: gold ? hex(gold) : null, jade: jade ? hex(jade) : null,
          families: [...fams], radii: [...radii].sort((a, b) => a - b),
          italics, photos, eyebrows,
          accentPct: (accentArea / (cr.width * cr.height)) * 100,
          inkHex: hex(inkRgb),
        };
      }

      // vertical spacing between siblings in main flow containers
      const gaps = new Set();
      const containers = canvas.querySelectorAll(".ig-body, .nlist, .steps, .cmp-list, .struck, .hd-layer, .tl");
      containers.forEach((c) => {
        const kids = [...c.children].filter(k => k.getBoundingClientRect().height > 0);
        for (let i = 1; i < kids.length; i++) {
          const a = kids[i - 1].getBoundingClientRect(), b = kids[i].getBoundingClientRect();
          const g = Math.round(b.top - a.bottom);
          if (g >= 0 && g < 400) gaps.add(g);
        }
      });

      // content bounding box (for dead-space).
      // BUG FIXED 2026-08-19: this used to union only LEAF text rects, but `texts` skips any
      // element with an element child. A quote paragraph containing an inline <span class="tz-hi">
      // — Simi's signature highlight — was therefore INVISIBLE to the content box, and dead-space
      // was measured from the highlighted word alone. It reported 31% on a card that visually
      // filled ~78%. Any element that renders its OWN text now counts, leaf or not.
      let minY = Infinity, maxY = -Infinity, minX = Infinity, maxX = -Infinity;
      const grow = (r) => { if (r.width === 0 || r.height === 0) return;
        minY = Math.min(minY, r.top - cr.top); maxY = Math.max(maxY, r.bottom - cr.top);
        minX = Math.min(minX, r.left - cr.left); maxX = Math.max(maxX, r.right - cr.left); };
      all.forEach((el) => {
        // does this element render text of its own (a direct non-empty text node)?
        const ownsText = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
        if (ownsText) grow(el.getBoundingClientRect());
      });
      texts.forEach((t) => { minY = Math.min(minY, t.y); maxY = Math.max(maxY, t.bottom); minX = Math.min(minX, t.x); maxX = Math.max(maxX, t.right); });

      // left-edge alignment of primary blocks (headline + body containers)
      const leftEdges = texts.filter(t => t.fs >= 20).map(t => Math.round(t.x));

      // MARKER: find any accented character actually PAINTED in Walona. The font maps
      // 40 of them to their bare letter, so this is invisible on screen - the only way
      // to catch it is to read the source text, not the render.
      const ACCENTED = /[\u00C0-\u00C5\u00C7-\u00CF\u00D1-\u00D6\u00D9-\u00DC\u00E0-\u00E5\u00E7-\u00EF\u00F1-\u00F6\u00F9-\u00FC\u00DD\u00FD\u00FF]/;
      const accentHits = [];
      if (isMarker) {
        const walk = document.createTreeWalker(canvas, NodeFilter.SHOW_TEXT);
        let n;
        while ((n = walk.nextNode())) {
          const t = (n.nodeValue || "").trim();
          if (!t || !ACCENTED.test(t)) continue;
          const el = n.parentElement;
          const fam = el ? getComputedStyle(el).fontFamily.split(",")[0].replace(/["']/g, "").trim() : "";
          if (/walona/i.test(fam)) {
            accentHits.push({ chars: [...new Set(t.match(new RegExp(ACCENTED, "g")) || [])].join(""),
                              text: t.slice(0, 60) });
          }
        }
      }

      return {
        ...out, texts, shadowCount, gradientCount, emoji, monoCount, accentHits,
        embedded: canvas.dataset.embedded || null,
        finding: canvas.dataset.finding || null,
        sizes: [...sizes].sort((a, b) => a - b), colors: [...colors], accents,
        gaps: [...gaps].sort((a, b) => a - b),
        contentBox: { minX, minY, maxX, maxY }, leftEdges,
      };
    }, GENERIC_FONTS);

    // ---------- compute checks in Node ----------
    // ---- NO OPACITY DIMMING (hard, registered 2026-08-20) ----
    // Dim with a TOKEN, never with `opacity`. Two reasons, both learned on c3-dashed-doomed-path:
    // (1) this linter reads DECLARED colours, so an opacity-dimmed element scores its full-strength
    //     value while rendering something far weaker. That template reported 8.38:1 and rendered
    //     4.03:1, and nothing caught it — the score was actively misleading.
    // (2) `opacity` composites the DOM subtree only. Marks drawn into the sibling .tz-svg layer set
    //     their colour directly and are untouched, so the connectors came out BRIGHTER than the boxes
    //     they connect. One dim tier silently became two.
    // SCOPE IS TEXT. Non-text decoration (the grain overlay, hairline rules) may still use opacity:
    // it carries no reading, so there is no contrast to misreport.
    const dimmedText = (data.texts || []).filter(t => typeof t.opacity === "number" && t.opacity < 0.999);
    add("no-opacity-dimming", "color", "hard", dimmedText.length === 0,
      dimmedText.length
        ? `${dimmedText.length} text element(s) dimmed with opacity — dim with a colour token instead`
        : "no text dimmed with opacity (dimming is token-driven)",
      dimmedText.slice(0, 4).map(t => `"${t.text}" @ ${t.opacity}`));

    if (!data.hasCanvas) {
      // DATUM artifacts are often PAGE-shaped (landing pages, documents, decks) and have no
      // canvas at all. That is not a defect, it is the wrong gate. Say so instead of scoring it.
      add("canvas-present", "canvas", "hard", false,
        data.mode === "datum"
          ? "no .canvas element — this looks like a page-shaped DATUM artifact, so the poster linter does not apply. Run: node scripts/datumqc.mjs <html>"
          : "no .canvas or .hd-canvas element");
    }
    else {
      const { mode, canvas } = data;
      const allowed = BRAND_FONTS[mode].map(f => f.toLowerCase());

      // CANVAS
      // Only S3 and S4 fix an aspect. S1 is free by definition and S2 varies.
      const AR = { S3: 0.8, S4: 16 / 9 };
      const surf = data.surface;
      const ar = canvas.w / canvas.h;
      if (surf && AR[surf] !== undefined) {
        add("canvas-size", "canvas", "hard", Math.abs(ar - AR[surf]) < 0.02,
            `${canvas.w}x${canvas.h} ratio ${ar.toFixed(3)} (declared ${surf}, expects ${AR[surf].toFixed(3)})`);
      } else if (surf) {
        add("canvas-size", "canvas", "info", canvas.w > 0 && canvas.h > 0,
            `${canvas.w}x${canvas.h} (declared ${surf}: no fixed aspect, variable OK)`);
      } else if (mode === "sharp" || mode === "datum" || mode === "apas") {
        add("canvas-size", "canvas", "hard", canvas.w === 1080 && canvas.h === 1350,
            `${canvas.w}x${canvas.h} (${mode} poster, no data-surface declared, so the S3 law applies. Declare data-surface to be judged against your own surface.)`);
      } else {
        add("canvas-size", "canvas", "info", canvas.w > 0 && canvas.h > 0,
            `${canvas.w}x${canvas.h} (no surface declared; variable OK for ${mode})`);
      }

      // MARGINS + CLIPPING
      const clipped = data.texts.filter(t => t.x < -CLIP_TOL || t.right > canvas.w + CLIP_TOL || t.y < -CLIP_TOL || t.bottom > canvas.h + CLIP_TOL);
      add("overflow-clip", "layout", "hard", clipped.length === 0, clipped.length ? `${clipped.length} element(s) extend beyond the canvas` : "nothing clips the canvas", clipped.map(t => `"${t.text}"`).slice(0, 6));
      const textOverflow = data.texts.filter(t => t.scrollW - t.clientW > 2);
      add("overflow-text", "layout", "hard", textOverflow.length === 0, textOverflow.length ? `${textOverflow.length} element(s) overflow their own box (text spilling)` : "no text overflows its box", textOverflow.map(t => `"${t.text}"`).slice(0, 6));
      const nearEdge = data.texts.filter(t => (t.x < SAFE_MARGIN || t.right > canvas.w - SAFE_MARGIN || t.y < SAFE_MARGIN || t.bottom > canvas.h - SAFE_MARGIN) && !(data.footer && t.bottom <= canvas.h && t.y >= data.footer.y - 4));
      add("safe-margin", "margins", "soft", nearEdge.length === 0, nearEdge.length ? `${nearEdge.length} text element(s) within ${SAFE_MARGIN}px of an edge` : `all content clears the ${SAFE_MARGIN}px safe margin`, nearEdge.map(t => `"${t.text}"`).slice(0, 6));

      // FOOTER
      add("footer-present", "brand", (mode === "sharp" || mode === "datum" || mode === "apas") ? "hard" : "soft", data.hasFooter, data.hasFooter ? "footer/wordmark present" : "no footer");

      // FONTS
      const badFont = data.texts.filter(t => t.isGeneric || !allowed.includes(t.famFirst.toLowerCase()));
      add("font-allowlist", "fonts", "hard", badFont.length === 0, badFont.length ? `${badFont.length} element(s) use a non-brand/generic font (likely a failed load)` : `only brand fonts used (${BRAND_FONTS[mode].join(", ")})`, [...new Set(badFont.map(t => t.famFirst))].slice(0, 6));
      const notLoaded = data.texts.filter(t => !t.isGeneric && allowed.includes(t.famFirst.toLowerCase()) && !t.loaded);
      add("font-loaded", "fonts", "hard", notLoaded.length === 0, notLoaded.length ? `${notLoaded.length} element(s) declared a brand font that is NOT loaded (fallback rendering)` : "all declared brand fonts are loaded", [...new Set(notLoaded.map(t => t.famFirst))].slice(0, 6));
      const floor = MIN_FONT_BY_SURFACE[data.surface] ?? MIN_FONT;
      const small = data.texts.filter(t => t.fs < floor);
      add("font-floor", "fonts", "hard", small.length === 0, small.length ? `${small.length} element(s) below ${floor}px (${data.surface || "no surface declared"})` : `all text ≥ ${floor}px for ${data.surface || "poster default"} (min ${Math.min(...data.texts.map(t => Math.round(t.fs)))}px)`, small.map(t => `"${t.text}" ${Math.round(t.fs)}px`).slice(0, 6));
      add("type-scale", "fonts", "soft", data.sizes.length <= MAX_TYPE_SIZES, `${data.sizes.length} distinct font sizes${data.sizes.length > MAX_TYPE_SIZES ? " (too many — tighten the hierarchy)" : " (disciplined)"}`, [data.sizes.join(", ") + "px"]);
      add("no-monospace", "fonts", "soft", data.monoCount === 0, data.monoCount ? `${data.monoCount} monospace element(s) (slop tell)` : "no monospace labels");

      // COLOR / CONTRAST
      const lowContrast = data.texts.filter(t => { const c = contrast(t.color, t.bg); const large = t.fs >= 24; return c < (large ? 3 : 4.5); }).map(t => ({ text: t.text, ratio: contrast(t.color, t.bg).toFixed(2), fg: toHex(t.color), bg: toHex(t.bg) }));
      add("contrast", "color", "soft", lowContrast.length === 0, lowContrast.length ? `${lowContrast.length} text element(s) below WCAG AA contrast` : "all text meets WCAG AA contrast", lowContrast.map(t => `"${t.text}" ${t.ratio}:1 (${t.fg} on ${t.bg})`).slice(0, 6));
      // ACCENT SALIENCE — the VALUE law (visuals.md §13). An accent must beat the GROUND on
      // value, not only on hue. Threshold 3:1 = WCAG 1.4.11 non-text contrast, the standard for
      // graphical objects, so it is an anchored number rather than an invented one.
      // Calibration: baby pink on cream = 1.42:1 FAIL · butter on cream = 1.13:1 FAIL ·
      // butter on charcoal = 11.52:1 PASS · baby pink on charcoal = 9.15:1 PASS.
      const accs = data.accentSurfaces || [];
      if (accs.length === 0) {
        add("accent-salience", "color", "info", true, `no accent surfaces found (ground ${data.ground}) — nothing to measure`);
      } else {
        const groundRgb = hexToRgb(data.ground);
        // A fill below threshold still passes if it carries a high-contrast KEYLINE: the shape
        // is legible because its EDGE has the value, even though its interior does not.
        const rated = accs.map(a => ({ ...a, ratio: contrast(a.rgb, groundRgb) }));
        const weak = rated.filter(a => a.ratio < MIN_ACCENT_CONTRAST && !a.keyed);
        const keyedCount = rated.filter(a => a.keyed && a.ratio < MIN_ACCENT_CONTRAST).length;
        add("accent-salience", "color", "soft", weak.length === 0,
          weak.length
            ? `${weak.length} accent surface(s) cannot pop against the ground ${data.ground} (need ≥${MIN_ACCENT_CONTRAST}:1 or a keyline) — the hue is fine, the VALUE is not`
            : `all ${rated.length} accent surface(s) salient on ${data.ground}` + (keyedCount ? ` (${keyedCount} carried by a keyline)` : ` (min ${Math.min(...rated.map(a => a.ratio)).toFixed(2)}:1)`),
          rated.map(a => `${a.hex} ${a.ratio.toFixed(2)}:1 on ${data.ground} [${a.kind}${a.keyed ? " +keyline" : ""}]${a.label ? ` "${a.label}"` : ""}`).slice(0, 8));
      }
      const offPalette = data.colors.filter(c => !PALETTE.has(c));
      add("palette", "color", "info", offPalette.length <= 8, `off-palette colors: ${offPalette.join(", ") || "none"} (color-mix intermediates are expected)`);
      // MARKER's one hard rule. Walona renders A-acute as a bare A with no missing-glyph
      // box, so an accented name is silently wrong on a published card. This is the only
      // thing standing between that and shipping.
      if (mode === "marker") {
        const hits = data.accentHits || [];
        add("marker-no-accents", "brand", "hard", hits.length === 0,
          hits.length
            ? `${hits.length} text node(s) carry accents Walona will DROP silently: `
              + hits.slice(0, 3).map(h => `${h.chars} in "${h.text}"`).join(" | ")
            : "no accented characters set in the marker hand");
      }
      if (mode === "sharp") { add("accent-limit", "color", "soft", data.accents.length <= 2, `${data.accents.length} accent word(s): ${data.accents.join(" / ") || "none"} (≤2)`); }

      // SPACING
      add("spacing-scale", "spacing", "soft", data.gaps.length <= MAX_SPACING_VALUES, `${data.gaps.length} distinct sibling gaps${data.gaps.length > MAX_SPACING_VALUES ? " (inconsistent — settle on a scale)" : ""}: ${data.gaps.join(", ")}px`);
      // DEAD SPACE: content should fill most of the vertical frame (allow padding)
      const cb = data.contentBox;
      const topGap = cb.minY, botGap = canvas.h - cb.maxY;
      const fillRatio = (cb.maxY - cb.minY) / canvas.h;
      // MARKER follows the SURFACE, not the mode. On a poster surface it owes the poster
      // fill law like any other; only an S1 inline figure gets the loose threshold. Caught
      // by rendering the first marker template and seeing a dead bottom third pass at 100.
      const markerPoster = mode === "marker" && data.surface !== "S1";
      const deadOk = (mode === "sharp" || mode === "datum" || mode === "apas" || markerPoster) ? fillRatio >= 0.72 : fillRatio >= 0.45;
      add("dead-space", "spacing", "soft", deadOk, `content fills ${(fillRatio * 100).toFixed(0)}% of height (top gap ${Math.round(topGap)}px, bottom gap ${Math.round(botGap)}px)${deadOk ? "" : " — large empty band, fill the frame"}`);

      // ALIGNMENT (primary blocks share a left edge)
      const distinctLefts = [...new Set(data.leftEdges)];
      add("alignment", "layout", "info", true, `primary blocks start at ${distinctLefts.length} distinct left edge(s): ${distinctLefts.join(", ")}px`);

      // ---------------- DATUM: the poster-shaped rules only ----------------
      // `scripts/datumqc.mjs` is the REGISTER gate and owns the doctrine (§12-§21: tracking
      // curve, headline tiers, motion, hero object, icon scale, accent ceiling, four radii,
      // two families, zero photographs, no black ink). Do NOT duplicate those here.
      // datum.md §23 is explicit: audit.mjs is the poster linter and the two gates have
      // different shapes. What lives here is only what is about being a POSTER.
      // §11's two card bans are the exception, kept because they are surface-conditional
      // (a card, not a document) and datumqc has no concept of a card. They belong in
      // datumqc once it grows one; see the note in datum.md §24.
      if (mode === "datum" && data.datum) {
        const D = data.datum;
        const isCard = canvas.w <= 1200 && canvas.h <= 1600;
        add("datum-eyebrow-on-card", "brand", isCard ? "hard" : "info", !isCard || D.eyebrows === 0,
          isCard ? (D.eyebrows === 0 ? "no eyebrow on a card (§11)" : `${D.eyebrows} eyebrow(s) on a card — §11 makes them document-only`)
                 : `${D.eyebrows} eyebrow(s), allowed outside card surfaces`);
        add("datum-italic-on-card", "brand", isCard ? "hard" : "info", !isCard || D.italics.length === 0,
          isCard ? (D.italics.length === 0 ? "no display italic on a card (§11)" : `${D.italics.length} italic element(s) on a card — the gold italic is document-only`)
                 : `${D.italics.length} italic element(s), allowed outside card surfaces`,
          D.italics.slice(0, 4).map(s => `"${s}"`));
        add("datum-register-gate", "brand", "info", true,
          "register doctrine is NOT checked here — run: node scripts/datumqc.mjs <html>");
      }

      // K42 · THE CLAIM/ARGUMENT SPLIT — only runs on a canvas that declares data-split
      if (data.split) {
        const { claim, argument } = data.split;
        if (!claim || !argument) {
          add("split-parts", "layout", "hard", false,
            `data-split="claim-argument" declared but ${!claim ? "[data-claim]" : "[data-argument]"} is missing`);
        } else {
          const RATIO = 2.5;   // below this the claim stops reading as a different register and becomes a lead-in
          const ratio = claim.fs / argument.fs;
          add("split-faces", "fonts", "hard", claim.fam.toLowerCase() !== argument.fam.toLowerCase(),
            claim.fam.toLowerCase() !== argument.fam.toLowerCase()
              ? `the two registers use different faces (${claim.fam} over ${argument.fam})`
              : `claim and argument are both set in ${claim.fam} — the split IS the device, one face is just a headline`);
          add("split-scale", "fonts", "hard", ratio >= RATIO,
            `claim is ${ratio.toFixed(1)}x the argument (need >=${RATIO}x)` +
            (ratio >= RATIO ? "" : " — at this ratio the claim reads as a first line, not as a claim"));
          // KL5: the hand is never the body. In KEEL the script face is the hand.
          add("split-hand-not-body", "fonts", "hard", !/caveat|shantell|script/i.test(argument.fam),
            /caveat|shantell|script/i.test(argument.fam)
              ? `the argument is set in ${argument.fam}, a hand face — law KL5 says the hand carries the claim, never the body`
              : "the argument is machine type, per KL5");
          add("split-argument-length", "density", "soft", argument.words >= 25,
            `the argument runs ${argument.words} words` +
            (argument.words >= 25 ? "" : " — under ~25 this is a subtitle, and the template is doing nothing a quote card cannot"));
        }
      }

      // K39 · THE EMPTY LENS — only runs on a canvas that declares data-lens
      if (data.lens) {
        const L = data.lens;
        if (L.mode !== "empty") {
          add("lens-empty", "layout", "info", true, `data-lens="${L.mode}" (only "empty" is checked)`);
        } else if (!L.box) {
          add("lens-empty", "layout", "hard", false, 'data-lens="empty" declared but no lens box was published — did kleonMarks().venn() run?');
        } else {
          const [lx, ly, lw, lh] = L.box;
          const TOL = 4; // a glyph box may graze the arc without a letter touching the lens
          const inside = data.texts.filter(t => t.right > lx + TOL && t.x < lx + lw - TOL && t.bottom > ly + TOL && t.y < ly + lh - TOL);
          add("lens-empty", "layout", "hard", inside.length === 0,
            inside.length ? `${inside.length} text element(s) sit INSIDE the venn overlap (${lw}x${lh}px) — the lens stays empty and gets named from outside`
                          : `venn lens ${lw}x${lh}px at (${lx},${ly}) is clear of text`,
            inside.map(t => `"${t.text}"`).slice(0, 6));
          const cap = L.caption;
          const capOutside = cap && !(cap.right > lx && cap.x < lx + lw && cap.bottom > ly && cap.y < ly + lh);
          add("lens-caption", "layout", "hard", !!capOutside,
            !cap ? 'data-lens="empty" but nothing carries [data-lens-caption] — an unnamed overlap is not the device, it is an unlabelled venn'
                 : capOutside ? "the overlap is named from outside the lens" : "the lens caption is inside the lens");
        }
      }

      // ---- FIGURE COPY LAW + PICTURE-HEADLINE LAW (Simi's rulings, brand/design-rules.md) ----
      // Declare-then-enforce, the same pattern as ISOTYPE MODE and the venn lens, and for the same
      // reason: a gate cannot infer intent, but it CAN refuse to let intent go undeclared.
      //   data-embedded="essay" -> the piece's prose is right there, so the figure carries no body copy
      //   data-finding="a,b"    -> the tokens that make the headline specific; the headline must contain them
      //
      // WHY MECHANICAL. The PICTURE-HEADLINE LAW has existed since 2026-08-10 and was violated anyway
      // on 2026-08-29 ("the comparison was rigged before it started" — no entity, no number, pure
      // metaphor), scoring 100/100 while doing it. A written rule that cannot fail is a preference.
      // Templates are exempt: their headlines are demo scaffolding, not findings.
      const isTemplate = /(^|[\\/])templates[\\/]/.test(htmlPath);
      // NO EYEBROW (Simi's ruling, restated 2026-08-30 after a fourth violation).
      // The canon already said "eyebrows are DOCUMENT-only, never on cards" and it never fired,
      // because nothing read it. Her test: delete the eyebrow, and if you can still tell which
      // section you are in, it was slop. On a figure whose headline names the entity, it always is.
      if (!isTemplate) {
        const eb = data.eyebrows || [];
        add("no-eyebrow", "brand", "hard", eb.length === 0,
          eb.length ? `${eb.length} eyebrow(s) present — the headline names the entity, so the eyebrow is restating orientation nobody needed`
                    : "no eyebrow",
          eb.slice(0, 3));
      }
      // ---- EMBEDDED GRAPHICS BLEND (brand/design-rules.md, 2026-12-08) — declare-then-enforce via data-host-bg ----
      if (data.hostBg) {
        const want = hexToRgb(data.hostBg.trim());
        const got = (data.groundBg.match(/\d+/g) || []).slice(0, 3).map(Number);
        const same = got.length === 3 && got.every((v, i) => Math.abs(v - want[i]) <= 3);
        add("embed-blend", "brand", "hard", same,
          same ? `ground matches the host page (${data.hostBg})` : `ground is ${data.groundBg} but the host page is ${data.hostBg} — it will read as a box dropped on the page`);
        const chrome = [[/\bissue\s*0?\d+\b/i, "issue number"], [/in this (publication|issue)/i, "'in this publication'"], [/\beditor\b/i, "editor credit"],
          [/(^|\n)\s*inside\s*:/i, "'Inside:' label"], [/[\u2192\u2794\u279C]/, "arrow glyph"], [/\b[a-z0-9-]+\.substack\.com\b/i, "URL"], [/\b20\d\d\s*\/\s*20\d\d\b/, "date range"]]
          .filter(([re]) => re.test(data.allText)).map(([, n]) => n);
        add("no-publication-chrome", "brand", "hard", chrome.length === 0,
          chrome.length ? `fake publication chrome on an embedded graphic: ${chrome.join(", ")}` : "no issue numbers, dates, URLs, bylines, arrows or 'Inside' labels");
        const bad = (data.footers || []).filter(t => /source/i.test(t) && !/^source\s*:/i.test(t));
        add("footer-source-only", "brand", "hard", bad.length === 0,
          bad.length ? "footer says more than the source — never restate the headline or a finding there" : "footer carries the source only (or no footer)", bad.slice(0, 2));
      }
      if (data.embedded === "essay") {
        const body = data.figureCopy || [];
        add("figure-copy-ban", "brand", "hard", body.length === 0,
          body.length ? `${body.length} body-copy block(s) sit under an essay-embedded figure — the prose already says it, so the picture must carry the point alone`
                      : "no caption or source paragraph under the figure",
          body.map(t => `.${t.cls} "${t.text}"`).slice(0, 4));
      }
      if (!isTemplate && data.headline) {
        const htxt = data.headline.toLowerCase();
        const toks = (data.finding || "").split(",").map(s => s.trim().toLowerCase()).filter(Boolean);
        if (!toks.length) {
          add("picture-headline-specificity", "brand", "hard", false,
            'no data-finding declared on the canvas — name the entity or the number that makes this headline specific, so a vague metaphor cannot pass by default');
        } else {
          const missing = toks.filter(t => !htxt.includes(t));
          add("picture-headline-specificity", "brand", "hard", missing.length === 0,
            missing.length ? `headline does not contain its declared finding token(s): ${missing.join(", ")} — it drifted off the finding it claims to state`
                           : `headline states the finding, naming ${toks.join(" + ")}`);
        }
      }

      // ANTI-SLOP
      add("no-emoji", "brand", "hard", !data.emoji, data.emoji ? "emoji present" : "no emoji");
      // hard offset shadows are core to tactile mode; only flag soft/blurry shadow soup in sharp/handdrawn
      add("no-box-shadow", "brand", mode === "tactile" ? "info" : "soft", mode === "tactile" || data.shadowCount === 0, data.shadowCount ? `${data.shadowCount} element(s) with box-shadow` + (mode === "tactile" ? " (hard offset shadows expected)" : "") : "no box-shadow");
      // DENSITY / chartjunk (gradient budget: sharp ≤1, hand-drawn 0)
      const gradBudget = mode === "sharp" ? 1 : 0;
      add("gradient-budget", "density", "soft", data.gradientCount <= gradBudget, `${data.gradientCount} gradient(s) (budget ${gradBudget})`);
    }

    // ---------- score ----------
    const hard = checks.filter(c => c.severity === "hard" && !c.pass);
    const soft = checks.filter(c => c.severity === "soft" && !c.pass);
    let score = 100 - soft.length * 5;
    if (hard.length) score = Math.min(score, 55) - (hard.length - 1) * 8;
    score = Math.max(0, score);
    const pass = hard.length === 0 && score >= 95;

    const report = { file: path.basename(htmlPath), mode: data.mode, score, pass, hardFails: hard.map(c => c.id), softFails: soft.map(c => c.id), checks };

    if (asJson) { console.log(JSON.stringify(report, null, 2)); }
    else {
      const ic = { hard: "✗", soft: "!", info: "·" };
      console.log(`\n  AUDIT  ${report.file}   mode: ${data.mode}`);
      console.log(`  ${pass ? "PASS" : "FAIL"}   score ${score}/100   ${hard.length} hard · ${soft.length} soft\n`);
      const cats = [...new Set(checks.map(c => c.category))];
      for (const cat of cats) {
        console.log(`  ${cat.toUpperCase()}`);
        for (const c of checks.filter(c => c.category === cat)) {
          const mark = c.pass ? "✓" : ic[c.severity];
          console.log(`    ${mark} ${c.id}: ${c.detail}`);
          if (!c.pass && c.targets?.length) console.log(`        → ${c.targets.join("  ·  ")}`);
        }
      }
      // ---- THE BLIND SPOTS, printed on EVERY run, pass or fail ----
      // Simi's standing rulings that NO check enforces. This block exists because four of her rulings
      // in a row were written down, never read, and violated at 100/100 — the picture-headline law
      // (2026-08-10), the eyebrow ban, the caption ban, and the type-variety rule. A score of 100
      // was being read as "she will be happy", when it only ever meant "nothing I test for is broken".
      // Printing the gaps makes them impossible to assume away. Move a line OUT of here only when a
      // real check replaces it. Register: brand/design-rules.md § THE ENFORCEMENT REGISTER.
      console.log("  \x1b[2mNOT CHECKED HERE — verify by hand before she sees it:\x1b[0m");
      for (const b of [
        "headline CLARITY: cover the picture, read the headline alone. Do you know what it proves?",
        "headline and image GEL: neither should need the other to be understood.",
        "TYPE VARIETY across the set: five metaphor diagrams is decoration with different props.",
        "the figure READS: the gate sees broken, never unclear. Open the PNG.",
        "text-on-stroke and label collisions inside hand-authored SVG.",
        "dead space by DISTRIBUTION: dead-space measures extent, and a footer hides a hollow middle.",
        "every number real and sourced. No check can know that.",
      ]) console.log(`    \x1b[2m·\x1b[0m ${b}`);
      console.log("");
    }
    process.exit(pass ? 0 : 1);
  } finally {
    await browser.close();
  }
}

main().catch((e) => { console.error("audit failed:", e.message); process.exit(2); });
