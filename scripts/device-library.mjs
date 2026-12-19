/* device-library.mjs — ONE device list for selection, assembled at read time from the sources that
   already exist. Nothing here copies or edits them: the library is a view, the sources stay the truth.

     node scripts/device-library.mjs            # counts per source and per status
     node scripts/device-library.mjs B2         # everything for an intent code, in selection order
     node scripts/device-library.mjs --json B2  # same, machine-readable (studio-run.mjs uses this)

   SOURCES (read-only)
   1. templates/*.html            INTENT:/DEVICE: header     → IMPLEMENTED  (a template studio-run can render)
   2. bible-data/Infographic-Bible_Kleon-Extraction_v1.json   device_shelf.devices (K1–K54, the shelf)
   3. bible-data/Infographic-Bible_Device-Register_v1.json    devices (DEV-xx, the Bible register)
   4. device-register/studio-devices.json                     approved Visual MBA additions (VMBA-xx)

   STATUS in the merged list
   IMPLEMENTED  a template declares the intent; can be selected and rendered now
   GUIDANCE     an approved device or rule with no template of its own (shelf FOUND/PARTIAL with an
                executable device line, Bible DEV with an intent code, VMBA modes and rules); printed
                with its move so the session can build it inside a template, never auto-rendered
   CANDIDATE    found but not approved (VMBA CANDIDATE); listed so it is not lost, never selected
   UNROUTED     a Bible DEV whose intent is free text with no A1–D9 code: exists, cannot be found by
                intent until a code is added (the Bible register is another session's file; see the log)
*/
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const J = p => JSON.parse(fs.readFileSync(path.join(ROOT, p), "utf8"));
const codesOf = s => [...new Set((Array.isArray(s) ? s.join(" ") : String(s || "")).match(/\b[A-E]\d{1,2}\b/g) || [])];

export function loadLibrary() {
  const lib = [];
  // 1 templates
  for (const f of fs.readdirSync(path.join(ROOT, "templates")).filter(f => f.endsWith(".html"))) {
    const head = fs.readFileSync(path.join(ROOT, "templates", f), "utf8").slice(0, 2600);
    const intent = ((head.match(/INTENT:\s*([^.\n(]+)/) || [])[1] || "").trim();
    const device = ((head.match(/DEVICE:\s*([^\n]+)/) || [])[1] || "").trim();
    lib.push({ id: f.replace(/\.html$/, ""), source: "template", status: intent ? "IMPLEMENTED" : "UNROUTED",
      codes: codesOf(intent), name: f.replace(/\.html$/, ""), move: device, template: f.replace(/\.html$/, "") });
  }
  // 2 Kleon shelf
  for (const k of J("bible-data/Infographic-Bible_Kleon-Extraction_v1.json").device_shelf.devices)
    lib.push({ id: k.id, source: "kleon-shelf", status: k.status === "BUILT" ? "GUIDANCE (built in a template)" : "GUIDANCE",
      shelfStatus: k.status, codes: codesOf(k.intent), name: k.name, move: k.device });
  // 3 Bible register
  for (const d of J("bible-data/Infographic-Bible_Device-Register_v1.json").devices) {
    const c = codesOf(d.intent);
    lib.push({ id: d.id, source: "bible-register", status: c.length ? "GUIDANCE" : "UNROUTED", codes: c,
      name: d.name, move: d.device, intentText: d.intent });
  }
  // 4 approved Visual MBA additions
  for (const v of J("device-register/studio-devices.json").devices) {
    const st = v.status === "SELECTABLE" ? "IMPLEMENTED" : v.status === "CANDIDATE" ? "CANDIDATE" : "GUIDANCE";
    lib.push({ id: v.id, source: "visual-mba", status: st, codes: v.intent === "any" ? ["any"] : codesOf(v.intent),
      name: v.name, move: v.mechanics || "", template: v.template, constraints: v.constraints, of: v.of });
  }
  // a template that a VMBA entry names is the same device: tag it so the log shows the link
  for (const t of lib.filter(x => x.source === "template"))
    t.registeredAs = lib.filter(x => x.source === "visual-mba" && x.template === t.id).map(x => x.id);
  return lib;
}

const ORDER = { "IMPLEMENTED": 0, "GUIDANCE": 1, "GUIDANCE (built in a template)": 1, "CANDIDATE": 2, "UNROUTED": 3 };
export function forIntent(lib, codes) {
  return lib.filter(x => x.codes.includes("any") || x.codes.some(c => codes.includes(c)))
    .sort((a, b) => ORDER[a.status] - ORDER[b.status] || (b.registeredAs?.length || 0) - (a.registeredAs?.length || 0));
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const lib = loadLibrary(); const args = process.argv.slice(2).filter(a => a !== "--json");
  if (!args.length) {
    const t = {}; for (const x of lib) { t[x.source] ??= {}; t[x.source][x.status] = (t[x.source][x.status] || 0) + 1; }
    console.log(`device library: ${lib.length} entries`); for (const [s, c] of Object.entries(t)) console.log(`  ${s.padEnd(15)} ${JSON.stringify(c)}`);
  } else {
    const hits = forIntent(lib, codesOf(args.join(" ")));
    if (process.argv.includes("--json")) console.log(JSON.stringify(hits));
    else for (const h of hits) console.log(`${h.status.padEnd(31)} ${h.source.padEnd(15)} ${h.id.padEnd(22)} ${h.name}${h.template ? "  → templates/" + h.template + ".html" : ""}`);
  }
}
