// pdf.mjs - paged PDF from a print-CSS HTML. Generic sibling to render.mjs.
//   node scripts/pdf.mjs <path-to-html> [out-basename] [out-dir]
// Honours @page via preferCSSPageSize. Never overwrites: versions like render.mjs.
import puppeteer from "puppeteer";
import fs from "node:fs";
import path from "node:path";

const [, , htmlArg, baseArg, dirArg] = process.argv;
if (!htmlArg) { console.error("usage: node scripts/pdf.mjs <html> [out-basename] [out-dir]"); process.exit(1); }

const html = path.resolve(htmlArg);
if (!fs.existsSync(html)) { console.error("not found:", html); process.exit(1); }
const outDir = path.resolve(dirArg ?? path.dirname(html));
const base = baseArg ?? path.basename(html).replace(/\.html?$/i, "");
fs.mkdirSync(outDir, { recursive: true });

function nextVersion(dir, base) {
  const re = new RegExp("^" + base.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "_v(\\d+)_");
  let max = 0;
  for (const f of fs.existsSync(dir) ? fs.readdirSync(dir) : []) {
    const m = f.match(re); if (m) max = Math.max(max, parseInt(m[1], 10));
  }
  return String(max + 1).padStart(2, "0");
}
const d = new Date();
const p2 = (n) => String(n).padStart(2, "0");
const stamp = `${d.getFullYear()}${p2(d.getMonth() + 1)}${p2(d.getDate())}_${p2(d.getHours())}${p2(d.getMinutes())}`;
const out = path.join(outDir, `${base}_v${nextVersion(outDir, base)}_${stamp}.pdf`);

const browser = await puppeteer.launch({ headless: "new", args: ["--no-sandbox", "--force-color-profile=srgb"] });
const page = await browser.newPage();
const msgs = [];
page.on("console", (m) => msgs.push(m.text()));
page.on("pageerror", (e) => msgs.push("pageerror: " + e.message));
await page.goto("file://" + html, { waitUntil: "networkidle0" });
await page.evaluate(async () => { if (document.fonts?.ready) await document.fonts.ready; });

// prove the faces actually painted rather than silently falling back
const fontCheck = await page.evaluate(() => ({
  bricolage: document.fonts.check("800 27px 'Bricolage Grotesque'"),
  // the KEEL body serif. Editorial Today since 2026-08-25; Fraunces still checked so a
  // pre-swap document that legitimately uses it does not read as a silent fallback.
  editorial: document.fonts.check("400 12px 'Editorial Today'"),
  fraunces: document.fonts.check("400 12px 'Fraunces'"),
  loaded: document.fonts.size,
}));

await page.pdf({
  path: out,
  printBackground: true,      // without this every ground colour vanishes
  preferCSSPageSize: true,    // honour @page; do NOT also pass `format`
  margin: { top: 0, right: 0, bottom: 0, left: 0 },
  displayHeaderFooter: false,
  timeout: 120000,
});
await browser.close();

const kb = (fs.statSync(out).size / 1048576).toFixed(2);
console.log(`wrote ${path.relative(process.cwd(), out)}  ${kb} MB`);
console.log(`fonts: Bricolage=${fontCheck.bricolage} EditorialToday=${fontCheck.editorial} Fraunces=${fontCheck.fraunces} faces=${fontCheck.loaded}`);
if (msgs.length) console.log("console:", msgs.slice(0, 5).join(" | "));
