/* render.mjs — HTML -> retina PNG (1080x1350, 2x).
   Usage: node scripts/render.mjs <path-to-html> [slug]
   - Waits for local fonts to load (document.fonts.ready).
   - Screenshots the .canvas element (exact 1080x1350) at deviceScaleFactor 2.
   - Writes outputs/<slug>/v##_YYYYMMDD_HHMM.png next to a copy of the html.
   - Never overwrites: version auto-increments per slug.
*/
import puppeteer from "puppeteer";
import { promises as fs } from "fs";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO = path.resolve(__dirname, "..");
const OUTDIR = path.join(STUDIO, "outputs");

function stamp() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, "0");
  return {
    date: `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}`,
    time: `${p(d.getHours())}${p(d.getMinutes())}`,
  };
}

async function nextVersion(dir) {
  try {
    const files = await fs.readdir(dir);
    let max = 0;
    for (const f of files) {
      const m = f.match(/^v(\d+)_/);
      if (m) max = Math.max(max, parseInt(m[1], 10));
    }
    return max + 1;
  } catch {
    return 1;
  }
}

async function main() {
  const htmlArg = process.argv[2];
  if (!htmlArg) {
    console.error("usage: node scripts/render.mjs <html> [slug]");
    process.exit(1);
  }
  const htmlPath = path.resolve(htmlArg);
  const slug = process.argv[3] || path.basename(htmlPath).replace(/\.html?$/, "");
  const dir = path.join(OUTDIR, slug);
  await fs.mkdir(dir, { recursive: true });

  const v = await nextVersion(dir);
  const { date, time } = stamp();
  const base = `v${String(v).padStart(2, "0")}_${date}_${time}`;

  const browser = await puppeteer.launch({
    headless: "new",
    args: ["--no-sandbox", "--force-color-profile=srgb"],
  });
  try {
    const page = await browser.newPage();
    // generous viewport; element.screenshot captures each canvas at its own natural size (posters 1080x1350, hand-drawn any size)
    await page.setViewport({ width: 1440, height: 2400, deviceScaleFactor: 2 });
    await page.goto(pathToFileURL(htmlPath).href, { waitUntil: "networkidle0" });
    await page.evaluate(async () => {
      if (document.fonts && document.fonts.ready) await document.fonts.ready;
    });
    // hand-drawn templates set window.__drawn = true once rough.js finishes; wait for it if present
    await page.waitForFunction("window.__drawn === true", { timeout: 4000 }).catch(() => {});
    const el = await page.$(".canvas, .hd-canvas, .tz-canvas");
    if (!el) throw new Error("No .canvas / .hd-canvas / .tz-canvas element found in the HTML.");

    const pngPath = path.join(dir, `${base}.png`);
    await el.screenshot({ path: pngPath });

    // keep the html twin beside the render
    const htmlTwin = path.join(dir, `${base}.html`);
    await fs.copyFile(htmlPath, htmlTwin);

    console.log(JSON.stringify({ ok: true, slug, version: v, png: pngPath, html: htmlTwin }, null, 2));
  } finally {
    await browser.close();
  }
}

main().catch((e) => {
  console.error("render failed:", e.message);
  process.exit(1);
});
