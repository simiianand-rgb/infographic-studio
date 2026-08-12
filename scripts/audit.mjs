/* audit.mjs — the design linter for the Infographic Studio.
   Usage: node scripts/audit.mjs <path-to-html> [--json]
   Loads the HTML headless, detects the MODE (sharp KEEL poster vs hand-drawn),
   and runs categorized checks: canvas/margins, spacing, fonts, color/contrast,
   layout integrity (overflow/clipping), alignment, anti-slop, density.
   Prints a scored, human-readable report (or JSON with --json). Exit 0 if pass.
   Enforces references/visual-principles.md. Work in progress: add a check, add a law.
*/
import puppeteer from "puppeteer";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";

const BRAND_FONTS = {
  sharp: ["Bricolage Grotesque", "Inter", "Libre Caslon Text", "Fraunces"],
  handdrawn: ["Shantell Sans", "Caveat", "Bricolage Grotesque", "Inter", "Libre Caslon Text", "Fraunces"],
  tactile: ["Bricolage Grotesque", "Fraunces", "Space Grotesk", "Caveat", "Inter", "Archivo Black"],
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
]);
const MIN_FONT = 15;        // px, hard floor
const SAFE_MARGIN = 30;     // px, warn band
const CLIP_TOL = 2;         // px beyond canvas = clipping
const MAX_TYPE_SIZES = 9;   // distinct font sizes before "no hierarchy" warn
const MAX_SPACING_VALUES = 8;

// ---- luminance / contrast ----
const lin = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
const lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const contrast = (a, b) => { const L1 = lum(a), L2 = lum(b); const hi = Math.max(L1, L2), lo = Math.min(L1, L2); return (hi + 0.05) / (lo + 0.05); };
const toHex = ([r, g, b]) => "#" + [r, g, b].map((x) => x.toString(16).padStart(2, "0")).join("");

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
      const canvas = document.querySelector(".tz-canvas") || document.querySelector(".hd-canvas") || document.querySelector(".canvas");
      const mode = document.querySelector(".tz-canvas") ? "tactile" : (document.querySelector(".hd-canvas") ? "handdrawn" : "sharp");
      const out = { mode, hasCanvas: !!canvas };
      if (!canvas) return out;
      const cr = canvas.getBoundingClientRect();
      out.canvas = { x: cr.left, y: cr.top, w: Math.round(cr.width), h: Math.round(cr.height) };
      const footEl = canvas.querySelector(".ig-foot") || canvas.querySelector(".hd-foot") || canvas.querySelector(".tz-foot");
      out.hasFooter = !!footEl;
      out.footer = footEl ? (() => { const r = footEl.getBoundingClientRect(); return { x: r.left - cr.left, y: r.top - cr.top, w: r.width, h: r.height, right: r.right - cr.left, bottom: r.bottom - cr.top }; })() : null;

      const loadedFams = new Set([...document.fonts].filter(f => f.status === "loaded").map(f => f.family.replace(/["']/g, "")));
      const rgb = (s) => { const m = s.match(/\d+(\.\d+)?/g); if (!m) return null; if (m.length >= 4 && parseFloat(m[3]) === 0) return null; return [Math.round(+m[0]), Math.round(+m[1]), Math.round(+m[2])]; };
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
          isGeneric: GEN.includes(famFirst.toLowerCase()),
          loaded,
          x: r.left - cr.left, y: r.top - cr.top, w: r.width, h: r.height,
          right: r.right - cr.left, bottom: r.bottom - cr.top,
          scrollW: el.scrollWidth, clientW: el.clientWidth,
          color, bg, contrast: (() => { const L1 = 0; return null; })(),
        });
      });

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

      // content bounding box (for dead-space): union of all visible leaf rects
      let minY = Infinity, maxY = -Infinity, minX = Infinity, maxX = -Infinity;
      texts.forEach((t) => { minY = Math.min(minY, t.y); maxY = Math.max(maxY, t.bottom); minX = Math.min(minX, t.x); maxX = Math.max(maxX, t.right); });

      // left-edge alignment of primary blocks (headline + body containers)
      const leftEdges = texts.filter(t => t.fs >= 20).map(t => Math.round(t.x));

      return {
        ...out, texts, shadowCount, gradientCount, emoji, monoCount,
        sizes: [...sizes].sort((a, b) => a - b), colors: [...colors], accents,
        gaps: [...gaps].sort((a, b) => a - b),
        contentBox: { minX, minY, maxX, maxY }, leftEdges,
      };
    }, GENERIC_FONTS);

    // ---------- compute checks in Node ----------
    if (!data.hasCanvas) { add("canvas-present", "canvas", "hard", false, "no .canvas or .hd-canvas element"); }
    else {
      const { mode, canvas } = data;
      const allowed = BRAND_FONTS[mode].map(f => f.toLowerCase());

      // CANVAS
      if (mode === "sharp") add("canvas-size", "canvas", "hard", canvas.w === 1080 && canvas.h === 1350, `${canvas.w}x${canvas.h} (sharp posters must be 1080x1350)`);
      else add("canvas-size", "canvas", "info", canvas.w > 0 && canvas.h > 0, `${canvas.w}x${canvas.h} (hand-drawn: variable OK)`);

      // MARGINS + CLIPPING
      const clipped = data.texts.filter(t => t.x < -CLIP_TOL || t.right > canvas.w + CLIP_TOL || t.y < -CLIP_TOL || t.bottom > canvas.h + CLIP_TOL);
      add("overflow-clip", "layout", "hard", clipped.length === 0, clipped.length ? `${clipped.length} element(s) extend beyond the canvas` : "nothing clips the canvas", clipped.map(t => `"${t.text}"`).slice(0, 6));
      const textOverflow = data.texts.filter(t => t.scrollW - t.clientW > 2);
      add("overflow-text", "layout", "hard", textOverflow.length === 0, textOverflow.length ? `${textOverflow.length} element(s) overflow their own box (text spilling)` : "no text overflows its box", textOverflow.map(t => `"${t.text}"`).slice(0, 6));
      const nearEdge = data.texts.filter(t => (t.x < SAFE_MARGIN || t.right > canvas.w - SAFE_MARGIN || t.y < SAFE_MARGIN || t.bottom > canvas.h - SAFE_MARGIN) && !(data.footer && t.bottom <= canvas.h && t.y >= data.footer.y - 4));
      add("safe-margin", "margins", "soft", nearEdge.length === 0, nearEdge.length ? `${nearEdge.length} text element(s) within ${SAFE_MARGIN}px of an edge` : `all content clears the ${SAFE_MARGIN}px safe margin`, nearEdge.map(t => `"${t.text}"`).slice(0, 6));

      // FOOTER
      add("footer-present", "brand", mode === "sharp" ? "hard" : "soft", data.hasFooter, data.hasFooter ? "footer/wordmark present" : "no footer");

      // FONTS
      const badFont = data.texts.filter(t => t.isGeneric || !allowed.includes(t.famFirst.toLowerCase()));
      add("font-allowlist", "fonts", "hard", badFont.length === 0, badFont.length ? `${badFont.length} element(s) use a non-brand/generic font (likely a failed load)` : `only brand fonts used (${BRAND_FONTS[mode].join(", ")})`, [...new Set(badFont.map(t => t.famFirst))].slice(0, 6));
      const notLoaded = data.texts.filter(t => !t.isGeneric && allowed.includes(t.famFirst.toLowerCase()) && !t.loaded);
      add("font-loaded", "fonts", "hard", notLoaded.length === 0, notLoaded.length ? `${notLoaded.length} element(s) declared a brand font that is NOT loaded (fallback rendering)` : "all declared brand fonts are loaded", [...new Set(notLoaded.map(t => t.famFirst))].slice(0, 6));
      const small = data.texts.filter(t => t.fs < MIN_FONT);
      add("font-floor", "fonts", "hard", small.length === 0, small.length ? `${small.length} element(s) below ${MIN_FONT}px` : `all text ≥ ${MIN_FONT}px (min ${Math.min(...data.texts.map(t => Math.round(t.fs)))}px)`, small.map(t => `"${t.text}" ${Math.round(t.fs)}px`).slice(0, 6));
      add("type-scale", "fonts", "soft", data.sizes.length <= MAX_TYPE_SIZES, `${data.sizes.length} distinct font sizes${data.sizes.length > MAX_TYPE_SIZES ? " (too many — tighten the hierarchy)" : " (disciplined)"}`, [data.sizes.join(", ") + "px"]);
      add("no-monospace", "fonts", "soft", data.monoCount === 0, data.monoCount ? `${data.monoCount} monospace element(s) (slop tell)` : "no monospace labels");

      // COLOR / CONTRAST
      const lowContrast = data.texts.filter(t => { const c = contrast(t.color, t.bg); const large = t.fs >= 24; return c < (large ? 3 : 4.5); }).map(t => ({ text: t.text, ratio: contrast(t.color, t.bg).toFixed(2), fg: toHex(t.color), bg: toHex(t.bg) }));
      add("contrast", "color", "soft", lowContrast.length === 0, lowContrast.length ? `${lowContrast.length} text element(s) below WCAG AA contrast` : "all text meets WCAG AA contrast", lowContrast.map(t => `"${t.text}" ${t.ratio}:1 (${t.fg} on ${t.bg})`).slice(0, 6));
      const offPalette = data.colors.filter(c => !PALETTE.has(c));
      add("palette", "color", "info", offPalette.length <= 8, `off-palette colors: ${offPalette.join(", ") || "none"} (color-mix intermediates are expected)`);
      if (mode === "sharp") { add("accent-limit", "color", "soft", data.accents.length <= 2, `${data.accents.length} accent word(s): ${data.accents.join(" / ") || "none"} (≤2)`); }

      // SPACING
      add("spacing-scale", "spacing", "soft", data.gaps.length <= MAX_SPACING_VALUES, `${data.gaps.length} distinct sibling gaps${data.gaps.length > MAX_SPACING_VALUES ? " (inconsistent — settle on a scale)" : ""}: ${data.gaps.join(", ")}px`);
      // DEAD SPACE: content should fill most of the vertical frame (allow padding)
      const cb = data.contentBox;
      const topGap = cb.minY, botGap = canvas.h - cb.maxY;
      const fillRatio = (cb.maxY - cb.minY) / canvas.h;
      const deadOk = mode === "sharp" ? fillRatio >= 0.72 : fillRatio >= 0.45;
      add("dead-space", "spacing", "soft", deadOk, `content fills ${(fillRatio * 100).toFixed(0)}% of height (top gap ${Math.round(topGap)}px, bottom gap ${Math.round(botGap)}px)${deadOk ? "" : " — large empty band, fill the frame"}`);

      // ALIGNMENT (primary blocks share a left edge)
      const distinctLefts = [...new Set(data.leftEdges)];
      add("alignment", "layout", "info", true, `primary blocks start at ${distinctLefts.length} distinct left edge(s): ${distinctLefts.join(", ")}px`);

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
      console.log("");
    }
    process.exit(pass ? 0 : 1);
  } finally {
    await browser.close();
  }
}

main().catch((e) => { console.error("audit failed:", e.message); process.exit(2); });
