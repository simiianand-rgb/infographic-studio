/* studio-run.mjs — the one command that takes a piece's VISUAL BRIEF to reviewed renders.
   Usage: node scripts/studio-run.mjs <brief.json> [--dry]
   Contract: Writing-Visual-Handoff_v1.md. Rules it enforces: Device-Combination-Rules_v1.md,
   Visual-QA-Scorecard_v1.md, brand/design-rules.md (humor block, only when the brief asks for humor).

   THE BRIEF
   { "source": {kind, ref, full, note}, "surface", "audience", "purpose", "tone": "plain|wry|joke-led",
     "beats": [ { id, where, lesson, relation, intent, producer?, data?, html?,
                  ground?: sand|charcoal, pillar?: money|tech|culture, heading?: default|personality|casual|mixed,
                  humor?: true|false } ] }

   PER BEAT
   1 SELECT   scripts/device-library.mjs merges, read-only: templates (INTENT headers), the Kleon shelf
              (K1–K54), the Bible register (DEV-xx) and the approved Visual MBA additions (VMBA-xx).
              Only IMPLEMENTED entries (a template) can be picked; GUIDANCE is printed with its move;
              CANDIDATE and UNROUTED are printed, never picked. The previous beat's device is skipped.
   2 BUILD    data-driven template + data → JSON injected; else the beat's filled html; ground,
              pillar and heading applied as classes.
   3 GATE     render.mjs → PNG · audit.mjs --json → score and hard fails · accent-text-check.mjs →
              text on fills · producer refusal (numbers that do not add up) · rendered fonts per role.
   4 SCORE    one scorecard per beat. Automated lines carry evidence. Every by-eye line, the real-phone
              check and the cold reader are UNVERIFIED unless a PERSON recorded a judgment in
              outputs/runs/<brief>/judgments.json:
                { "b1": { "R1": {"mark": 2, "who": "Simi", "when": "2026-12-19", "evidence": "…"} } }
              Verdict: REFUSED > FAIL (hard gate, or a ✱ line marked 0 by a person, whatever the audit
              score) > DRAFT (any ✱ line unverified) > READY FOR PUBLISH DECISION. A script never
              writes a judgment.
   5 HUMOR    only when the brief's tone or the beat asks for it: the humor rules are read live from
              brand/design-rules.md into the run folder and R11b points at them. Otherwise R11b is N/A
              with the reason. Humor is never added because a rule exists.
*/
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { loadLibrary, forIntent } from "./device-library.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const briefPath = path.resolve(process.argv[2] || "");
const DRY = process.argv.includes("--dry");
if (!process.argv[2] || !fs.existsSync(briefPath)) { console.error("usage: node scripts/studio-run.mjs <brief.json> [--dry]"); process.exit(2); }
const B = JSON.parse(fs.readFileSync(briefPath, "utf8"));
const name = path.basename(briefPath, ".json");
const OUT = path.join(ROOT, "outputs/runs", name); fs.mkdirSync(OUT, { recursive: true });
const JUDG = path.join(OUT, "judgments.json");
const judgments = fs.existsSync(JUDG) ? JSON.parse(fs.readFileSync(JUDG, "utf8")) : {};
const codesOf = s => [...new Set(String(s || "").match(/\b[A-D]\d{1,2}\b/g) || [])];
const LIB = loadLibrary();
const tplSrc = n => fs.readFileSync(path.join(ROOT, "templates", n + ".html"), "utf8");
const isData = n => /<script type="application\/json" id="data">/.test(tplSrc(n));
const run = args => { try { return execFileSync("node", args, { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }); } catch (e) { return (e.stdout || "") + (e.stderr || ""); } };

// humor rules, read live (design-rules.md belongs to another session: read, never written)
function humorRules() {
  const src = fs.readFileSync(path.join(ROOT, "brand/design-rules.md"), "utf8").split("\n");
  const keep = /PROOF CARDS AND NOSTALGIA|Joke-led infographics|real scene, never a vague prop|Type A Woman drawings/;
  const out = []; let on = false;
  for (const l of src) { if (/^#{2,3} /.test(l)) on = keep.test(l); if (on) out.push(l); }
  return out.join("\n");
}

const log = [`# studio-run · ${name} · ${new Date().toISOString()}`, "",
  `Source: ${B.source?.kind} · ${B.source?.ref} · full source read: ${B.source?.full === false ? "NO — " + (B.source?.note || "") : "yes"}`,
  `Surface: ${B.surface || "UNDECLARED"} · audience: ${B.audience || "UNDECLARED"} · purpose: ${B.purpose || "UNDECLARED"} · tone: ${B.tone || "plain"}`,
  `Library: ${LIB.length} entries (templates, kleon-shelf, bible-register, visual-mba; read-only) · judgments file: ${fs.existsSync(JUDG) ? "present" : "none yet"}`, ""];
let prev = null; const rows = [];

// "build both so I can decide" (Simi, 2026-12-19): a beat may list alternatives, untested drawings of
// other devices; each renders beside the template pick as its own beat <id>~<device>, and Simi's choice
// (judgments.json: { "<id>": { "choice": "<id or id~device>", "who", "when" } }) is logged to
// device-register/choices.json, which ranks that device first for the intent next time.
const beats = [];
for (const bt of B.beats) {
  beats.push(bt);
  for (const alt of bt.alternatives || []) beats.push({ ...bt, ...alt, id: `${bt.id}~${alt.device}`, altOf: bt.id, forceUntested: true, onMissingDevice: "draw-untested", producer: undefined, alternatives: undefined });
}
const CH = path.join(ROOT, "device-register/choices.json");
const choices = fs.existsSync(CH) ? JSON.parse(fs.readFileSync(CH, "utf8")) : [];
for (const [id, j] of Object.entries(judgments)) if (j && j.choice) {
  const bt = B.beats.find(b => b.id === id); if (!bt) continue;
  const key = `${name}:${id}`;
  if (!choices.some(c => c.key === key)) {
    const dev = j.choice.includes("~") ? j.choice.split("~")[1] : (bt.producer || "template-pick");
    choices.push({ key, intent: bt.intent, chose: dev, over: [j.choice.includes("~") ? "template-pick" : null, ...(bt.alternatives || []).map(a => a.device)].filter(x => x && x !== dev), who: j.who, when: j.when });
  }
}
fs.writeFileSync(CH, JSON.stringify(choices, null, 1));
const liked = c => choices.filter(x => !/TEST FIXTURE/.test(x.who || "")).filter(x => codesOf(x.intent).some(k => c.includes(k))).map(x => x.chose);

for (const bt of beats) {
  // 1 SELECT ---------------------------------------------------------------------------------------
  const want = codesOf(bt.intent);
  const prefs = liked(want);
  const hits = forIntent(LIB, want).sort((a, b) => prefs.filter(x => x === b.id || x === b.template).length - prefs.filter(x => x === a.id || x === a.template).length);
  const impl = bt.forceUntested ? [] : [...new Set(hits.filter(h => h.status === "IMPLEMENTED" && h.template).map(h => h.template))];
  let pick = bt.producer || null, why = pick ? "forced by the brief" : "";
  if (!pick) {
    const base = n => (n || "").replace(/-(dark|bone|ink|b|forest|graphite)$/, "");
    const fresh = impl.filter(n => base(n) !== base(prev));
    // FIT, not just intent (2026-12-19: a "process with one break" picked the ledger because both carry C2).
    // Score each IMPLEMENTED template by (a) data shape: the beat's data keys found in the template's own
    // example JSON, and (b) words from the beat's relation + lesson found in the template's INTENT/DEVICE
    // header. Ties keep the library order (past choices, then Visual-MBA-registered, then the rest).
    const words = t => new Set(String(t || "").toLowerCase().match(/[a-z]{4,}/g) || []);
    const want_w = words(`${bt.relation || ""} ${bt.lesson || ""}`);
    const fit = n => {
      const src = tplSrc(n); let sc = 0, notes = [];
      if (bt.data) { const m = src.match(/<script type="application\/json" id="data">([\s\S]*?)<\/script>/);
        let ex = {}; try { ex = m ? JSON.parse(m[1]) : {}; } catch {}
        const k = Object.keys(bt.data).filter(x => !["title","note","pillar","lede"].includes(x));
        const hit = k.filter(x => x in ex).length; if (k.length) { sc += 10 * hit / k.length; notes.push(`data keys ${hit}/${k.length}`); }
        if (!m) { sc -= 20; notes.push("not data-driven"); } }
      const head = (src.match(/<!--[\s\S]*?-->/g) || []).slice(0, 2).join(" ").match(/(INTENT|DEVICE):[^\n]*(\n[^\n]*){0,3}/g) || [];
      const hw = words(head.join(" ")); const wh = [...want_w].filter(x => hw.has(x));
      sc += wh.length; if (wh.length) notes.push(`words: ${wh.slice(0, 5).join(", ")}`);
      return { n, sc, notes };
    };
    const scored = fresh.map(fit).sort((a, b) => b.sc - a.sc);
    if (scored.length > 1) bt._fit = (`- fit scores: ${scored.map(x => `${x.n} ${x.sc.toFixed(1)}${x.notes.length ? " (" + x.notes.join("; ") + ")" : ""}`).join(" · ")}`);
    pick = (scored[0] && scored[0].n) || impl[0] || null;
    why = pick ? `best fit among ${scored.length} IMPLEMENTED for this intent${fresh.length < impl.length ? ", after skipping the previous beat's device" : ""}` : "";
  }
  log.push(`## ${bt.id} · ${bt.lesson}`, `- where: ${bt.where || "?"}`, `- owed because: ${bt.relation || "NOT STATED (P3 fails)"}`,
    ...(bt.altOf ? [`- ALTERNATIVE to ${bt.altOf}: rendered so Simi can choose; record "choice" in judgments.json`] : []),
    ...(prefs.length ? [`- past choices for this intent: ${prefs.join(", ")} (ranked first)`] : []),
    `- intent ${bt.intent} → library hits: ${hits.length} (${["IMPLEMENTED", "GUIDANCE", "CANDIDATE"].map(s => s + " " + hits.filter(h => h.status.startsWith(s)).length).join(", ")})`);
  for (const h of hits) log.push(`  - ${h.status} · ${h.source} · ${h.id} · ${h.name}${h.template ? " → templates/" + h.template + ".html" : ""}${h.status === "CANDIDATE" ? " (not approved, never picked)" : ""}${h.status.startsWith("GUIDANCE") && h.move ? " · move: " + h.move.slice(0, 110) : ""}`);
  if (bt._fit) log.push(bt._fit);
  log.push(`- picked: ${pick || "NONE"} (${why})`);
  // no template for this intent: the brief chooses what happens (Simi, 2026-12-19: build both, she decides)
  //   onMissingDevice "stop"          → flag the gap and draw nothing
  //   onMissingDevice "draw-untested" → accept a drawing the session built from a GUIDANCE move (beat.html),
  //                                     gate it like any other, and mark the device UNTESTED (a ✱ line, so DRAFT at best)
  let untested = null;
  if (!pick) {
    const mode = bt.onMissingDevice || B.onMissingDevice || "draw-untested";
    const guide = hits.filter(h => h.status === "GUIDANCE");
    const g = guide.find(h => h.id === bt.device) || guide[0];
    if (mode === "stop" || !g) { log.push(`- STOP (${mode === "stop" ? "brief says stop" : "no GUIDANCE move either"}): nothing IMPLEMENTED for ${bt.intent}.${g ? " Nearest move: " + g.id + " " + g.name : ""}`, ""); rows.push({ id: bt.id, pick: "—", verdict: "NO TEMPLATE (stopped)" }); continue; }
    if (!bt.html) { log.push(`- DRAW-UNTESTED: no template; draw ${g.id} "${g.name}" from its move and pass it as beat.html. Move: ${g.move}`, ""); rows.push({ id: bt.id, pick: "untested:" + g.id, verdict: "NEEDS A DRAWING (from " + g.id + ")" }); continue; }
    untested = g; pick = "untested-" + g.id; why = `no template; drawn from GUIDANCE ${g.id} (${g.source}) and marked untested`;
    log.push(`- picked: ${pick} (${why})`);
  }
  prev = pick;

  // 2 BUILD ----------------------------------------------------------------------------------------
  let html;
  if (bt.html) html = fs.readFileSync(path.resolve(path.dirname(briefPath), bt.html), "utf8");
  else if (!untested && isData(pick)) {
    html = tplSrc(pick);
    if (bt.data) html = html.replace(/(<script type="application\/json" id="data">)[\s\S]*?(<\/script>)/, `$1\n${JSON.stringify(bt.data, null, 1)}\n$2`);
    else log.push(`- no data in the beat: rendered with ${pick}'s own example data`);
  } else { log.push(`- STOP: ${pick} has its words hard-coded; the beat needs an "html" filled copy.`, ""); rows.push({ id: bt.id, pick, verdict: "NEEDS FILLED COPY" }); continue; }
  if (!bt.html) html = html.replace(/(href|src)="\.\.\//g, '$1="../../../').replace(/url\("\.\.\//g, 'url("../../../');
  const body = html.match(/<body class="([^"]*)"/);
  if (body) {
    let cls = body[1].split(/\s+/).filter(Boolean);
    if (bt.ground === "charcoal") cls = cls.filter(c => c !== "m-light").concat("m-dark");
    if (bt.ground === "sand") cls = cls.filter(c => c !== "m-dark").concat("m-light");
    if (bt.heading === "personality") cls.push("h-personality");
    if (bt.heading === "mixed") cls.push("h-mixed"); // Walona heading + Caveat notes with the key phrase in Casual Human (templates that support it)
    if (bt.heading === "casual") html = html.replace("</head>", `<style>h1,h2,.h,.hd-title,.tz-title,.title{font-family:'Casual Human',cursive!important;letter-spacing:0!important}</style></head>`);
    html = html.replace(body[0], `<body class="${[...new Set(cls)].join(" ")}"`);
  }
  if (bt.data && bt.pillar) html = html.replace(/("pillar"\s*:\s*")[a-z]+(")/, `$1${bt.pillar}$2`);
  const file = path.join(OUT, `${bt.id}_${pick}.html`); fs.writeFileSync(file, html);
  if (DRY) { log.push("- dry run: built, not rendered", ""); rows.push({ id: bt.id, pick, verdict: "DRY" }); continue; }

  // 3 GATE -----------------------------------------------------------------------------------------
  const png = (run(["scripts/render.mjs", file, `run-${name}-${bt.id}`]).match(/"png":\s*"([^"]+)"/) || [])[1] || null;
  let audit = { score: null, checks: [] }; try { audit = JSON.parse(run(["scripts/audit.mjs", file, "--json"])); } catch {}
  const hard = audit.checks.filter(c => !c.pass && c.severity === "hard").map(c => c.id);
  const soft = audit.checks.filter(c => !c.pass && c.severity !== "hard").map(c => c.id);
  const acc = run(["scripts/accent-text-check.mjs", file]).split("\n")[0].trim(); const accPass = /PASS/.test(acc);
  const clip = audit.checks.find(c => /overflow|clip/.test(c.id));
  let probe = { refused: false, fonts: [] };
  try { probe = JSON.parse(run(["scripts/font-roles.mjs", file, "--json"])); } catch {}
  const fontLine = probe.fonts.map(f => `${f.role}: ${f.rendered}${f.fallback ? " (FALLBACK from " + f.css + ")" : ""}`).join("; ");

  // 5 HUMOR ----------------------------------------------------------------------------------------
  const wantsHumor = bt.humor === true || (bt.humor !== false && /wry|joke/.test(B.tone || ""));
  let humorNote = `N/A · humor not requested (tone "${B.tone || "plain"}"${bt.humor === false ? ", beat opted out" : ""}); rules not applied`;
  if (wantsHumor) { const hr = path.join(OUT, `${bt.id}_humor-rules.md`); fs.writeFileSync(hr, `# Humor rules for ${bt.id}, read live from brand/design-rules.md\n\n` + humorRules()); humorNote = `UNVERIFIED · judge the captions against ${path.basename(hr)} (rules 6, 14 and the Dec 9/10 blocks)`; }

  // 4 SCORE ----------------------------------------------------------------------------------------
  const J = judgments[bt.id] || {};
  const human = (id, label, crit, fallback) => {
    const j = J[id]; const tag = `${id}${crit ? " ✱" : ""} ${label}`;
    return j ? { tag, mark: j.mark, ev: `${j.who}, ${j.when}: ${j.evidence}`, crit, human: true } : { tag, mark: "UNVERIFIED", ev: fallback, crit, human: true };
  };
  const auto = (tag, mark, ev, crit) => ({ tag, mark, ev, crit, human: false });
  const L = [
    auto("P0 ✱ audience/purpose", B.audience && B.purpose ? 2 : 0, `${B.audience || "missing"} / ${B.purpose || "missing"}`, true),
    auto("P1 ✱ lesson stated", bt.lesson ? 2 : 0, bt.lesson || "missing", true),
    auto("P3 ✱ picture owed", bt.relation ? 2 : 0, bt.relation || "missing", true),
    untested ? auto("P5 ✱ device tested", "UNVERIFIED", `UNTESTED: drawn from ${untested.id} "${untested.name}" with no template; needs a person's look before it counts`, true) : auto("P5 primary device", 2, `${pick} for ${bt.intent}`),
    auto("P8 no repeat", rows.at(-1)?.pick === pick ? 0 : 2, `previous beat: ${rows.at(-1)?.pick || "none"}`),
    auto("P9 surface declared", B.surface ? 2 : 0, B.surface || "undeclared"),
    auto("R4 ✱ no clipping (script)", clip ? (clip.pass ? 2 : 0) : "UNVERIFIED", clip ? clip.id : "no clip check ran", true),
    auto("R14/R21 ✱ text on fills", accPass ? 2 : 0, acc, true),
    auto("R11 fonts rendered", probe.fonts.some(f => f.fallback) ? 1 : 2, fontLine || "probe failed"),
    auto("audit.mjs", audit.score ?? "ERR", `score ${audit.score}; hard: ${hard.join(", ") || "none"}; soft: ${soft.join(", ") || "none"}`),
    human("R0", "final export at real width", true, "nobody has looked at the export at its real display width"),
    human("R1", "cold reader gets the lesson", true, "needs a person who has not seen it"),
    human("R2", "truthful geometry (by eye)", true, "by-eye check not recorded"),
    human("R5", "legible on a real phone", true, "real-device check not recorded"),
    human("R6-R13", "relationship, hierarchy, typography, spacing (by eye)", false, "by-eye review not recorded"),
    human("R17-R18", "house grammar, set variety (by eye)", false, "by-eye review not recorded"),
    wantsHumor ? human("R11b", "caption voice", false, humorNote) : auto("R11b caption voice", "N/A", humorNote),
  ];
  const zeroCrit = L.filter(l => l.crit && l.mark === 0).map(l => l.tag);
  const unverCrit = L.filter(l => l.crit && l.mark === "UNVERIFIED").map(l => l.tag);
  const verdict = probe.refused ? "REFUSED (input does not add up)"
    : (hard.length || zeroCrit.length) ? `FAIL (${[...hard, ...zeroCrit].join(", ")})${audit.score === 100 ? " — despite audit 100" : ""}`
    : untested ? `UNTESTED DEVICE · DRAFT (${unverCrit.length} ✱ lines need a recorded judgment)`
    : unverCrit.length ? `DRAFT (${unverCrit.length} ✱ lines need a recorded judgment)`
    : "READY FOR PUBLISH DECISION";
  const sheet = [`# Scorecard · ${name} · ${bt.id} · ${pick}`, "", `Lesson: ${bt.lesson}`, `Picked: ${pick} — ${why}`, `PNG: ${png}`, "",
    "| Line | Mark | Who | Evidence |", "|---|---|---|---|",
    ...L.map(l => `| ${l.tag} | ${l.mark} | ${l.human ? (J[l.tag.split(" ")[0]] ? "person" : "—") : "script"} | ${l.ev} |`), "",
    probe.refused ? "REFUSED: the template's arithmetic check rejected the input; nothing was drawn.\n" : "",
    `VERDICT: ${verdict}`, "", "To record a judgment, add it to judgments.json in this folder and rerun. A script never fills a person's line."];
  fs.writeFileSync(path.join(OUT, `${bt.id}_scorecard.md`), sheet.join("\n"));
  log.push(`- png: ${png}`, `- gate: audit ${audit.score} · hard ${hard.join(", ") || "none"} · text-on-fill ${accPass ? "PASS" : "FAIL"} · refused ${probe.refused}`,
    `- fonts: ${fontLine}`, `- humor: ${humorNote}`, `- verdict: ${verdict}`, "");
  rows.push({ id: bt.id, pick, verdict });
}
log.push("## Summary", "| beat | device | verdict |", "|---|---|---|", ...rows.map(r => `| ${r.id} | ${r.pick} | ${r.verdict} |`));
fs.writeFileSync(path.join(OUT, "log.md"), log.join("\n"));
console.log(log.slice(-rows.length - 3).join("\n")); console.log(`\nlog: ${path.join(OUT, "log.md")}`);
