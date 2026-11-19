/* render.mjs — HTML -> retina PNG (1080x1350, 2x).
   Usage: node scripts/render.mjs <path-to-html> [slug]
   - Waits for local fonts to load (document.fonts.ready).
   - Screenshots the .canvas element (exact 1080x1350) at deviceScaleFactor 2.
   - Writes outputs/<slug>/v##_YYYYMMDD_HHMM.png next to a copy of the html.
   - Never overwrites: version auto-increments per slug.
   - Writes a SIDECAR v##_*.json recording the SURFACE (S1-S4) and measured
     aspect, so downstream gates can apply the right law instead of one law.

   WHY THE SIDECAR EXISTS. The 1080x1350 canvas is an S3 social-card law. An S1
   inline figure owes a completely different aspect, and drift_audit.py had no
   way to tell them apart, so it reported nine inline intent proofs as
   off-canvas. Same class of error the Bible already hit when a 0.73 print
   constant from a 6x9 book page was found hard-failing every 4:5 card by
   construction. A render that does not record its surface cannot be judged.

   Declare it on the canvas element: <div class="canvas" data-surface="S3">.
   Absent, it is INFERRED from the measured aspect and marked inferred:true —
   inference is a fallback, never a substitute for declaring.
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
    const el = await page.$(".canvas, .hd-canvas, .tz-canvas, .mk-canvas");
    if (!el) throw new Error("No .canvas / .hd-canvas / .tz-canvas / .mk-canvas element found in the HTML.");

    const pngPath = path.join(dir, `${base}.png`);
    await el.screenshot({ path: pngPath });

    // ---- surface: declared, else inferred from the measured aspect
    const meta = await page.evaluate(() => {
      const c = document.querySelector(".canvas, .hd-canvas, .tz-canvas, .mk-canvas");
      const r = c.getBoundingClientRect();
      const declared =
        c.getAttribute("data-surface") ||
        document.body.getAttribute("data-surface") ||
        document.documentElement.getAttribute("data-surface") ||
        (document.querySelector("svg[data-surface]") || {}).getAttribute?.("data-surface") ||
        null;
      return { w: Math.round(r.width), h: Math.round(r.height), declared };
    });
    const aspect = Number((meta.w / meta.h).toFixed(3));
    // S3 social card 4:5 · S4 video frame 16:9 · S2 hero/cover wide · S1 inline, free
    const infer = (a) =>
      Math.abs(a - 0.8) < 0.02 ? "S3" : Math.abs(a - 1.778) < 0.06 ? "S4" : a > 1.15 ? "S2" : "S1";
    const surface = meta.declared || infer(aspect);
    // Only S3 and S4 have a fixed aspect. S1 is free by definition and S2 varies.
    const EXPECT = { S3: 0.8, S4: 1.778 };
    const expected = EXPECT[surface] ?? null;
    const conforms = expected === null ? null : Math.abs(aspect - expected) < 0.02;

    const sidecar = {
      slug, version: v, png: path.basename(pngPath),
      source_html: path.relative(STUDIO, htmlPath),
      rendered: new Date().toISOString(),
      width: meta.w, height: meta.h, aspect,
      surface,
      surface_declared: Boolean(meta.declared),
      surface_inferred: !meta.declared,
      expected_aspect: expected,
      conforms_to_surface: conforms,
    };
    const sidecarPath = path.join(dir, `${base}.json`);
    await fs.writeFile(sidecarPath, JSON.stringify(sidecar, null, 2));

    // keep the html twin beside the render
    const htmlTwin = path.join(dir, `${base}.html`);
    await fs.copyFile(htmlPath, htmlTwin);

    if (!meta.declared) {
      console.warn(
        `note: no data-surface declared — inferred ${surface} from aspect ${aspect}. ` +
        `Declare it on the canvas element so the gates judge this against the right law.`
      );
    }
    if (conforms === false) {
      console.warn(
        `WARNING: declared ${surface} expects aspect ${expected}, rendered ${aspect} ` +
        `(${meta.w}x${meta.h}). Either the canvas is wrong or the surface is.`
      );
    }

    console.log(JSON.stringify(
      { ok: true, slug, version: v, png: pngPath, html: htmlTwin, sidecar: sidecarPath, surface, aspect },
      null, 2));
  } finally {
    await browser.close();
  }
}

main().catch((e) => {
  console.error("render failed:", e.message);
  process.exit(1);
});
