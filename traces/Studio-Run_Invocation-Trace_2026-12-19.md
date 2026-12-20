# Studio run · invocation trace · 2026-12-19

How to verify the new studio path yourself. All paths are relative to
`~/Documents/CLAUDE PROJECTS/infographic-studio/`. Nothing here is committed yet.

## 1. Run it

```
node scripts/device-library.mjs            # the one combined device list, counts by source and status
node scripts/device-library.mjs B2         # everything for an intent, in selection order
node scripts/studio-run.mjs briefs/test_money-and-credit.json
node scripts/font-roles.mjs <file.html>    # rendered font per role, with fallback detection
```

## 2. The call chain, per beat (scripts/studio-run.mjs)

| Step | What runs | Reads | Writes |
|---|---|---|---|
| 0 | `loadLibrary()` from `scripts/device-library.mjs` | `templates/*.html` (INTENT/DEVICE headers) · `bible-data/Infographic-Bible_Kleon-Extraction_v1.json` (K1–K54) · `bible-data/Infographic-Bible_Device-Register_v1.json` (DEV-xx, read only, another session's dirty file) · `device-register/studio-devices.json` (VMBA-xx) | nothing |
| 1 SELECT | `forIntent(lib, codes)`: sorts IMPLEMENTED → GUIDANCE → CANDIDATE → UNROUTED; templates named by an approved VMBA entry rank first; the previous beat's device is skipped | brief `intent` | log lines, one per library hit, with its status |
| 2 BUILD | data template + `data` → JSON injected; else the beat's filled `html`; `ground`, `pillar`, `heading` applied | `templates/<pick>.html` | `outputs/runs/<brief>/<beat>_<pick>.html` |
| 3 GATE | `scripts/render.mjs` → PNG · `scripts/audit.mjs --json` · `scripts/accent-text-check.mjs` · `scripts/font-roles.mjs --json` (fonts + producer refusal) | the built file | `outputs/run-<brief>-<beat>/vNN_*.png` |
| 4 HUMOR | only if brief `tone` is wry/joke-led or the beat says `humor: true`: humor blocks read live from `brand/design-rules.md` (read only) | design-rules.md | `<beat>_humor-rules.md`; R11b UNVERIFIED pointing at it. Otherwise R11b = N/A with the reason |
| 5 SCORE | scorecard lines: script-judged lines carry evidence; R0, R1, R2, R5 (✱) and the by-eye lines are UNVERIFIED unless `judgments.json` holds a person's mark | `outputs/runs/<brief>/judgments.json` | `<beat>_scorecard.md`, `log.md` |

Verdict order: REFUSED > FAIL (any hard gate, or a ✱ line a person marked 0, **whatever the audit score**) > DRAFT (a ✱ line unverified) > READY FOR PUBLISH DECISION. No script writes a judgment.

## 3. What the test showed (outputs/runs/test_money-and-credit/)

The brief is invented test content. `judgments.json` there is a **TEST FIXTURE**, labelled as such, written only to exercise the judgment path.

| Beat | Intent → pick | Gate | Verdict | Proves |
|---|---|---|---|---|
| b1 | B2 → worked-ledger (VMBA-G1 ranks it first; isotype-unit-array also IMPLEMENTED) | audit 100, text-on-fill PASS | **FAIL despite audit 100**: the fixture marks R2 = 0 | a person's critical 0 overrides an automated 100 |
| b1, no judgments (`outputs/runs/test_casual-heading/`) | same, heading "casual" | headline rendered Casual Human | **DRAFT (4 ✱ lines need a recorded judgment)** | by-eye, phone and cold-reader lines are never auto-passed |
| b2 | C5 → converging-hub (forced; kleon-node-map also IMPLEMENTED) | audit 55 | FAIL (font-allowlist) | real blocker: audit.mjs does not allow Walona; that file is another session's |
| b3 | A4 → tradeoff-frontier | not run | NEEDS FILLED COPY | hard-coded templates stop instead of drawing the sample words; G3 frontier curve listed as CANDIDATE, not picked |
| b4-negative | B2 → worked-ledger, wrong subtotal | template refused | REFUSED | bad arithmetic never draws |
| b5-humor | B2 → worked-ledger (forced) | humor rules loaded | FAIL (font-allowlist, Walona heading) | humor rules invoked only on request; R11b UNVERIFIED pointing at `b5-humor_humor-rules.md` |
| earlier run (`log_run2_no-repeat-demo.md`) | b5 unforced → isotype-unit-array | — | — | no-repeat rule skipped the ledger after b4 used it |

## 4. Library counts (node scripts/device-library.mjs)

| Source | IMPLEMENTED | GUIDANCE | CANDIDATE | UNROUTED |
|---|---|---|---|---|
| templates (70) | 24 | — | — | 46 (no INTENT header) |
| Kleon shelf (54) | — | 54 (8 already built into templates) | — | — |
| Bible register (59) | — | 16 (have an intent code) | — | 43 (free-text intent, no code) |
| Visual MBA (15) | 2 (G1 ledger, G2 hub) | 5 (G1a, G2a, H1, R1, R2) | 8 (G3–G9, people) | — |

The existing device lists stay where they are; the library reads them every run. Gaps it exposes:
46 templates and 43 Bible devices cannot be found by intent until they get a code. Adding codes to the Bible register needs its owner (dirty file).

## 5. Rendered fonts per visual (scripts/font-roles.mjs, 2026-12-19)

| Visual | Headline | Notes / hand | Labels | Fallback |
|---|---|---|---|---|
| 01 struck-pair v04 | Bricolage Grotesque ExtraBold | Caveat | Bricolage | none |
| 02 isotype | Bricolage | Caveat | Bricolage | none |
| 03 quadrant | Bricolage | Caveat | Bricolage | none |
| 04 trade-off | Bricolage | — | Editorial Today ExtraBold | none (the subhead slot is empty) |
| 05 / 05b timeline | Casual Human | Casual Human | Caveat | none |
| 06 checklist | Bricolage | Caveat | Editorial Today | none |
| ledger v5 (sand, charcoal) | Walona Handraw | Caveat | Caveat | none |
| FICO hub v6 | Walona Handraw | Walona Handraw | Editorial Today ExtraBold | none |
| people test | Walona Handraw | Walona Handraw | Caveat | none |

Hand faces available in `assets/fonts/` (no downloads): **Casual Human** (KEEL `--tz-hand`, hand-drawn `--hd-hand`; Simi: keep as an option), **Walona Handraw** (opt-in personality heading), **Caveat** (KEEL `--tz-script`, `--r-voice`, the notes default), **Shantell Sans** (alternate `--hd-hand`, not reviewed). All are per-visual options in VMBA-H1, none a global default.

## 6. Article provenance trace

Complete as far as the records allow. Evidence: `traces/TypeA-Article_Visual-and-Writing-Trace_2026-12-19.md` (§0–8 visuals, §11 writing) and `traces/TypeA-Article_Eden-Build-Log-b157ebe1_copy_2026-12-19.md` (a copy of Eden note b157ebe1).
Open gaps stated there: no transcript of the Dec 10 writing session; no record of the Grok QA pass (the ledger's Dec 11 QA box is unchecked); the skills used are unknown (no Eden chat has active skills).

## 7. When no template exists (Simi, 2026-12-19: build both, she decides)
Brief or beat field `onMissingDevice`:
- `"stop"`: the run flags the gap, names the nearest written move, draws nothing. Test: `outputs/runs/test_missing-device/` beat m1-stop → NO TEMPLATE (stopped).
- `"draw-untested"` (default): the session draws the device from its GUIDANCE move and passes it as `beat.html`; the run gates it like any other and adds a ✱ line "device tested: UNVERIFIED", so it can never pass as tested. Test: beat m2-draw, Kleon K24 repetition block from `briefs/drawings/repetition-block_K24.html` → first run FAIL (the audit caught opacity dimming in the sketch), fixed → UNTESTED DEVICE · DRAFT.

## 8. Crosswalk (device-register/device-crosswalk_v1.json)
Judgement pass, one reason per match. Kleon 54: template 11, partial 15, treatment 7, none 21. Bible 59: template 9, partial 19, image-gen covers 6, web/app/photo direction 10, none 15.
Nine pairs describe the same move in both lists. After merging those, **32 device families have no template**; with the 8 unapproved Visual MBA candidates, **40 distinct in-scope devices have no template.** 34 more are partial (a mode or small change on an existing template would cover them).

## 9. Build both, Simi decides (Simi, 2026-12-19, voice)
A beat may carry `alternatives: [{device, html}]`: each renders beside the template pick as `<id>~<device>`, marked untested. Her pick goes in judgments.json as `{"<id>": {"choice": "<id or id~device>", "who", "when"}}`; the run logs it to `device-register/choices.json` and ranks that device first for the same intent next time. Test fixtures never change ranking.
Test: `outputs/runs/test_build-both/` (worked-ledger + K24 drawing side by side; fixture choice logged in `choices_test-evidence.json`; the live choices.json was reset to empty afterwards).

## 10. Eden (2026-12-19)
Appended PART F2 to ★ Substack playbook (3afc22ed) and a one-line pointer to ★ CODEX + CLAUDE START HERE (79104ff0), so Substack work in Eden routes visuals through this run.

## 11. Templates the pieces called for (2026-12-19)
The two essay visual plans (`plans/second-clock_DRAFT_v1_visual-plan.json`, `plans/2026-07-14_substack_ai-cognition_v11_draft_visual-plan.json`) dispatch to five templates that did not exist (NEXT.md defect D1).
- BUILT: `templates/failure-rail.html` (C2, one marked break, refuses 0 or >1 breaks), `templates/loop-ring.html` (C2 cyclic, one trap, refuses otherwise), `templates/ghost-bar.html` (B3/B1 claimed vs measured on one checked scale, ghost always = the claim).
- ALREADY EXISTED under another name, so not rebuilt: ranked-bars → `ranked-protagonist` (already a fusion of the same Lenny device); annotated-specimen → `anatomy-specimen` (its INTENT now also names D6). `scripts/stage6.py` TEMPLATE map repointed to the real files.
- Selection fix: intent alone picked worked-ledger for "a process with one break" (both carry C2). studio-run now scores each IMPLEMENTED template by data-shape match plus relation/lesson words in its INTENT/DEVICE header, and logs the scores.
- Audit false positive fixed in the template: loop-ring's centre class `eye` read as an eyebrow; renamed `loop-eye`.
- Test: `briefs/test_piece-devices.json` → p1 failure-rail, p2 loop-ring, p3 ghost-bar, all DRAFT (4 ✱ judgments pending). Audit 100 on each template; text-on-fill PASS after the hand-note highlight became an underline.

## 12. Font option "mixed" (Simi, 2026-12-19)
After comparing four pairings (outputs/font-compare/*_font-options.png), Simi chose: "walona headings casual human notes and caveat notes mixed in".
Rule that makes the mix carry meaning: notes are Caveat; the one word or phrase the reader must catch (the <mark> in the note) is Casual Human.
- Templates: class `h-mixed` in failure-rail, loop-ring, ghost-bar (now their default body class). ghost-bar turns a <mark> in an SVG note into a tspan.t-key.
- Run: brief `heading: "mixed"` adds h-mixed. Recorded as an approved option on VMBA-H1 in device-register/studio-devices.json.
- Test: briefs/test_mixed-heading.json → three DRAFTs; font-roles shows Walona headline and Caveat + Casual Human notes; audit 100 and text-on-fill PASS on all three.
