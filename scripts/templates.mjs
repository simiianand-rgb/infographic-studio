/* templates.mjs — print the LIVE template inventory, parsed from the files themselves.
   Usage: node scripts/templates.mjs [intent-or-text]      e.g. `node scripts/templates.mjs A5`

   Why this exists: SKILL.md used to quote a list of four templates. There are now ten times that,
   and the list went stale the week it was written. A runbook that quotes an inventory is wrong by
   the next session; a runbook that reads one cannot be. Anything that needs to know what exists
   calls this instead of listing.

   It reads two comment fields from each template: `INTENT:` (the visuals.md §1 code and gloss) and
   `DEVICE:` (the move, one line). A template carrying neither is reported under NO INTENT DECLARED,
   which is a hygiene finding rather than a crash: an unlabelled template cannot be routed to.
*/
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../templates");
const q = (process.argv[2] || "").toLowerCase();

const first = (s, re) => (s.match(re)?.[1] || "").replace(/\s+/g, " ").trim();

const rows = fs.readdirSync(DIR).filter(f => f.endsWith(".html")).sort().map(f => {
  const src = fs.readFileSync(path.join(DIR, f), "utf8");
  const head = src.slice(0, 2600);
  // The canvas element is whatever carries a class containing "canvas". Read the whole class string
  // rather than matching known scopes: registers get added (fgs, dat) and a detector that only knows
  // last month's scopes silently reports "?" on the newest work, which is the failure this file exists
  // to prevent. An unrecognised scope prints raw, so it names itself.
  const canvas = first(src, /class="([^"]*\bcanvas\b[^"]*)"/);
  const dark = /\bdark\b|\bgraphite\b/.test(canvas);
  const scope = /\btz-canvas\b/.test(canvas) ? "KEEL"
    : /\bhd-canvas\b/.test(canvas) ? "hand-drawn"
    : /\bdat\b/.test(canvas) ? "DATUM"            // renamed from `fgs` / Forest Green Serif, 2026-08-20
    : /\bfgs\b/.test(canvas) ? "DATUM (old .fgs)"
    : /^canvas\b/.test(canvas.trim()) ? "legacy .canvas"
    : canvas ? `?scope: ${canvas}` : "?";
  return {
    name: f.replace(/\.html$/, ""),
    intent: first(head, /INTENT:\s*([^.\n(]+)/),
    device: first(head, /DEVICE:\s*([^.\n]+)/),
    register: scope.startsWith("?") || scope === "hand-drawn" || scope === "legacy .canvas"
      ? scope : `${scope}${dark ? " (dark)" : " (light)"}`,
  };
});

const hit = r => !q || [r.name, r.intent, r.device].join(" ").toLowerCase().includes(q);
const shown = rows.filter(hit);
const declared = shown.filter(r => r.intent);
const bare = shown.filter(r => !r.intent);

console.log(`\n  TEMPLATES  ${rows.length} on disk${q ? `  ·  filter "${q}" -> ${shown.length}` : ""}\n`);
for (const r of declared) {
  console.log(`  ${r.name.padEnd(26)} ${r.intent.padEnd(36)} ${r.register}`);
  if (r.device) console.log(`  ${" ".repeat(26)} ${r.device.slice(0, 96)}`);
}
if (bare.length) {
  console.log(`\n  NO INTENT DECLARED (${bare.length}) — cannot be routed to by intent, fix by adding an`);
  console.log(`  "INTENT: <code> <gloss>" comment at the top of the file:`);
  for (const r of bare) console.log(`    ${r.name.padEnd(26)} ${r.register}`);
}
console.log(`\n  Devices, including the 40+ with no template yet: the device_shelf block in`);
console.log(`  Reference Library/Craft Studies/Infographic Bible/Infographic-Bible_Kleon-Extraction_v1.json\n`);
