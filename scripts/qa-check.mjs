/* qa-check.mjs — deterministic structural QA for an infographic HTML.
   Usage: node scripts/qa-check.mjs <path-to-html>
   Loads the HTML in a headless browser and checks the rules that don't need eyes.
   Prints a JSON scorecard. Exit 0 if pass band (>=95 and no hard fails), else 1.
   The VISUAL rubric (design-rules.md) is scored separately by the session.
*/
import puppeteer from "puppeteer";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const KEEL_PALETTE = new Set([
  "#f4f4f4", "#ffffff", "#eaeaea", "#212121", "#555555", "#8c8c90",
  "#292826", "#232220", "#f2f1ec", "#a29c91",
  "#ffb8fc", "#fffa64", "#c3dbff", "#d1f48c", "#d1f864",
  "#9a0103", "#0a0d27", "#273416", "#441f16", "#4ac88c", "#e0a64a",
]);

async function main() {
  const htmlArg = process.argv[2];
  if (!htmlArg) {
    console.error("usage: node scripts/qa-check.mjs <html>");
    process.exit(1);
  }
  const htmlPath = path.resolve(htmlArg);
  const browser = await puppeteer.launch({ headless: "new", args: ["--no-sandbox"] });
  const checks = [];
  const add = (id, pass, hard, detail) => checks.push({ id, pass, hard: !!hard, detail });

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1080, height: 1350, deviceScaleFactor: 2 });
    await page.goto(pathToFileURL(htmlPath).href, { waitUntil: "networkidle0" });
    await page.evaluate(async () => { if (document.fonts?.ready) await document.fonts.ready; });

    const r = await page.evaluate(() => {
      const out = {};
      const canvas = document.querySelector(".canvas");
      out.hasCanvas = !!canvas;
      if (canvas) {
        const cr = canvas.getBoundingClientRect();
        out.canvasW = Math.round(cr.width);
        out.canvasH = Math.round(cr.height);
      }
      out.hasFooter = !!document.querySelector(".ig-foot");
      out.hasHeadshot = !!document.querySelector(".ig-foot .foot-head");

      // walk text nodes: min font size + emoji presence
      const EMOJI = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2190}-\u{21FF}\u{2B00}-\u{2BFF}️\u{1F1E6}-\u{1F1FF}]/u;
      let minFont = Infinity, emoji = false, smallEls = [];
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      let n;
      while ((n = walker.nextNode())) {
        const t = n.textContent.trim();
        if (!t) continue;
        if (EMOJI.test(t)) emoji = true;
        const el = n.parentElement;
        const fs = parseFloat(getComputedStyle(el).fontSize);
        if (fs < minFont) minFont = fs;
        if (fs < 15) smallEls.push({ text: t.slice(0, 30), size: fs });
      }
      out.minFont = isFinite(minFont) ? minFont : null;
      out.emoji = emoji;
      out.smallEls = smallEls.slice(0, 8);

      // box-shadow usage (drop-shadow soup) — allow none
      let shadows = 0;
      document.querySelectorAll("*").forEach((el) => {
        const s = getComputedStyle(el).boxShadow;
        if (s && s !== "none") shadows++;
      });
      out.shadowCount = shadows;

      // collect used colors (color + background-color) for palette check
      const colors = new Set();
      const toHex = (rgb) => {
        const m = rgb.match(/\d+/g);
        if (!m) return null;
        if (m.length >= 4 && m[3] === "0") return null; // transparent
        const h = m.slice(0, 3).map((x) => parseInt(x, 10).toString(16).padStart(2, "0")).join("");
        return "#" + h;
      };
      document.querySelectorAll("*").forEach((el) => {
        const cs = getComputedStyle(el);
        [cs.color, cs.backgroundColor].forEach((c) => {
          const hx = toHex(c);
          if (hx) colors.add(hx);
        });
      });
      out.colors = [...colors];
      return out;
    });

    add("canvas-present", r.hasCanvas, true, "a .canvas element exists");
    add("canvas-size", r.canvasW === 1080 && r.canvasH === 1350, true, `${r.canvasW}x${r.canvasH} (want 1080x1350)`);
    add("footer-present", r.hasFooter, true, ".ig-foot exists");
    add("footer-headshot", r.hasHeadshot, false, "footer has a headshot node");
    add("font-floor-15px", r.minFont != null && r.minFont >= 15, true, `min font ${r.minFont}px` + (r.smallEls.length ? ` — offenders: ${JSON.stringify(r.smallEls)}` : ""));
    add("no-emoji", !r.emoji, true, "no emoji codepoints");
    add("no-box-shadow", r.shadowCount === 0, false, `${r.shadowCount} elements with box-shadow`);
    const offPalette = r.colors.filter((c) => !KEEL_PALETTE.has(c));
    // palette check is soft: color-mix / anti-aliased values will appear; report only
    add("palette-adherence", offPalette.length <= 6, false, `off-palette colors: ${offPalette.join(", ") || "none"}`);

    const hardFails = checks.filter((c) => c.hard && !c.pass);
    const softFails = checks.filter((c) => !c.hard && !c.pass);
    // score: hard fail => capped at 60; each soft fail -5
    let score = 100 - softFails.length * 5;
    if (hardFails.length) score = Math.min(score, 60) - (hardFails.length - 1) * 10;
    score = Math.max(0, score);

    const pass = hardFails.length === 0 && score >= 95;
    console.log(JSON.stringify({ file: path.basename(htmlPath), score, pass, hardFails: hardFails.map(c => c.id), checks }, null, 2));
    process.exit(pass ? 0 : 1);
  } finally {
    await browser.close();
  }
}

main().catch((e) => { console.error("qa failed:", e.message); process.exit(2); });
