---
name: infographic-studio
description: "Make a publishable, on-brand visual: decide whether a picture is owed at all, pick the communication INTENT and the SURFACE, choose a device, build it as HTML, gate it, export a PNG. KEEL output is Simi personal brand only, never APAS; DATUM output is global and may be used for APAS or any venture. Triggers: 'create an infographic on [topic]', 'make an infographic', 'turn this into an infographic', 'LinkedIn infographic', 'diagram this', 'visualise this', 'draw this', 'what picture goes with this', 'carousel', 'cover image', 'thumbnail'."
---

# Infographic Studio — runbook

Operational steps. Law lives in `visuals.md` (the intent library, the register blocks, the role contract,
the caption recipe, the surface taxonomy, the borrowing law) and `brand/design-rules.md` (the QA rubric).
The map is `The-Picture-Machine_v1.html`. Where we left off is `NEXT.md`. Work from the root of
the `infographic-studio` repo; every path below is relative to it.

**Never quote an inventory in here.** Templates and devices change weekly; the two commands in step 3 read
what actually exists. This file was stale by 35 templates once. Do not do it again.

---

## THE SPINE — six steps, and four of them happen before a mark is made

**POINT · STRIP** → is there a picture here at all
**SHAPE · SIZE** → which picture
**DRAW · GATE** → make it, check it
**BANK** → runs underneath, registers anything new back into the Infographic Bible

Steps 1 and 2 are the most-skipped and the cheapest.

---

## 1 · POINT — name the one thing it must land

One sentence, in Simi's words, of what the reader should walk away holding. If that sentence needs an
"and", it is two pictures.

## 2 · STRIP — the strip test, and it is allowed to end here

**Remove the visual. Does the point survive intact?** If yes, it was decoration. Say so and stop. A
session that never returns "this does not need a picture" is not running this step.

## 3 · SHAPE — intent first, then device, then template

**a. Name the INTENT** from `visuals.md` §1 (25 codes, A1–D7). What is prose failing at here:
simultaneity, magnitude, topology, or recognition? The intent is the lookup key for everything below.

**b. Look up the DEVICE before the template.** The device library holds far more moves than the template
folder does, and a device is written to be executable without seeing the source image.

**The shelf, readable, in this repo:** `bible-data/DEVICE-SHELF.md` — 54 devices and 6 laws as a flat
table with the `intent` codes and which of them has a template here. Source of that table:
`bible-data/Infographic-Bible_Kleon-Extraction_v1.json` → `device_shelf`. Regenerate it with
`python3 bible-data/make-device-shelf.py` after pulling a newer extraction.

The shelf's corpus-health auditor (`shelf_audit.py`) stayed in simi-os on purpose: it needs the Bible's
source images and index, so it cannot run from here. Run it there when you care about coverage.
**Most devices have no template yet.** That is normal: a device is a recipe, and building it into a
template is a small job you can do inside this run.

**b2. From a piece (essay, Substack, reel or video script): run the brief, not a one-off.**
The writing session and the studio agree the beats (lesson, why a picture is owed, intent, where it sits)
and write them as a brief; one command then selects, renders, gates and scores every beat:
```bash
node scripts/studio-run.mjs briefs/<piece>.json     # format in the script header; contract: Writing-Visual-Handoff_v1.md
```
Selection reads ONE combined list, `node scripts/device-library.mjs <intent>`: the templates' INTENT
headers, the Kleon shelf, the Bible device register and the approved Visual MBA additions
(`device-register/studio-devices.json`), all read-only. Only IMPLEMENTED entries are picked; GUIDANCE is
printed with its move; CANDIDATE is never picked; the previous beat's device is skipped. Humor rules
(`brand/design-rules.md`) load only when the brief's tone or beat asks for humor. A person's marks go in
`outputs/runs/<brief>/judgments.json`; trace: `traces/Studio-Run_Invocation-Trace_2026-12-19.md`. Each beat gets a
scorecard (`Visual-QA-Scorecard_v1.md`) with by-eye and cold-reader lines left UNVERIFIED: the verdict
stays DRAFT until a person fills them. Combination rules: `Device-Combination-Rules_v1.md`.

**c. Then the live template inventory:**
```bash
node scripts/templates.mjs          # everything, grouped, with its intent and register
node scripts/templates.mjs A5       # filter by intent code, family, or any word
```

**d. Borrowing law (`visuals.md` §17).** A device found in someone else's corpus crosses into Simi's
register only after fusion with a second source, **or** an explicitly logged solo adopt: a dated line in
the `visuals.md` log naming the device, the single source, and why fusion was declined. Never silent.

## 4 · SIZE — the surface decides the register, the word budget and the floor

**A surface is defined by the pixel width where the DECISION happens, not by the export size.** A YouTube
thumbnail exports at 1280 and is decided at about 168. Five families, 22 surfaces, in
`bible-data/Infographic-Bible_Surfaces_v1.json` and `visuals.md` §16.

**Declare it on the canvas** (`<div class="tz-canvas" data-surface="S3">`) or the gates cannot judge the
piece against its own law. Absent, `render.mjs` infers from aspect and warns.

- **1080×1350 is the S3 poster law, not a global one.** An S1 inline figure is whatever shape the
  argument needs; S4 is 16:9.
- **The surface names the register, never habit and never mood.** Tie-breaker: if the artifact's job is to
  be *trusted*, DATUM (`brand/datum.css`). If its job is to be *liked*, KEEL
  (`brand/tactile.css`). Neither is the default. Never blend them in one artifact. Never cross either
  into APAS.
- **Accents are re-measured per ground, never carried across.** Butter is 11.52:1 on charcoal and 1.13:1
  on cream. A ground flip is a re-measure, not a colour swap (`visuals.md` §13).

## 5 · DRAW

**a. Copy gate first.** Route every word through `anti-ai-language-gate`. No em dashes, no emoji,
deny-replace ≤1. **Every number is real or `[VERIFY]`.** Never invent a stat, a quote or a credential.

**a1. NO EYEBROW.** None, ever, on a figure. Hard-checked by `no-eyebrow`. The headline names the
entity, so the eyebrow restates orientation nobody needed. This is a REPEAT ruling.

**a2. THE FIGURE OWNS THE ROOM** (Simi's ruling 2026-08-30; law in `brand/design-rules.md`). Three
things, and the first two are hard-checked by `audit.mjs` so you cannot skip them by accident:

- **A figure embedded in a piece carries NO caption and NO source paragraph.** The prose is already
  on the page; a caption under the picture just restates it. Declare `data-embedded="essay"` on the
  canvas and `figure-copy-ban` enforces it. A figure that travels ALONE (S3 share card) keeps its
  caption — `visuals.md` §15 still governs those. **A banned caption carrying a source does not lose
  the source; it moves to the essay's figure credit line.**
- **Declare `data-finding="<entity>,<number>"` on the canvas.** The headline must contain every token
  you declare. `picture-headline-specificity` hard-fails a missing declaration and hard-fails a
  headline that drifted off it. This exists because the PICTURE-HEADLINE LAW dates to 2026-08-10 and
  was violated anyway at 100/100 ("the comparison was rigged before it started" — no entity, no
  number, pure metaphor). Then read the headline ALONE with the picture covered: you must know
  exactly what the picture proves. Headline and image have to gel like a hook.
- **Vary the TYPE across a set, not just the subject.** A run of five conceptual metaphors is
  decoration with different props. Spread across quantity (ISOTYPE), rank, composition, matrix
  (the empty-cell finding), specimen, timeline, table. If the piece has real numbers and every
  figure you made is a drawing of an idea, you skipped the data. Shop the scraped library:
  `bible-data/Infographic-Bible_Intake-Decode_v1.json` → `variants_proposed` (19) and
  `studio_feed.templates_to_build`.

**b. Producer routing is a grounding rule, not a taste rule** (`visuals.md` §10). Text-bearing work is
Producer B (HTML here). **Image generation may never render text or numbers** — it invents labels and a
wrong number inside a picture never gets proofread.

**c. Build.** `cp templates/<template>.html _drafts/<slug>.html`, then fill it. Keep the canvas structure
and the footer. Structure differs by family, so read the file you copied rather than assuming: the
KEEL set uses `.tz-canvas` / `.tz-layer` / `.tz-svg` / `.tz-foot`, the DATUM set uses `.dat`
(`brand/datum.css`), the hand-drawn set uses `.hd-canvas`, and the four legacy templates still use
`.canvas` / `.ig-*`. `templates.mjs` prints the register per template, so you never have to guess which
family a name belongs to.

**d. Hand-drawn marks** come from `assets/js/kleon-marks.js` on top of `rough.js`, never from a
handwriting font: Simi's type lock stands, and the hand survives in the STROKES. The API is documented in
`templates/KLEON-TEMPLATES.md`. Marks re-measure from the DOM on every render, so new copy re-fits.

**e. If the piece carries a drawn figure**, `visuals.md` §14 (the role contract: described / living /
insight, carried by fidelity, achromatic) and §15 (the caption recipe: 12–16 words, flat statement then
the turn, never describes the drawing) are law.

## 6 · GATE — all of them, in order, before Simi sees it

> **A 100/100 IS NOT COMPLIANCE.** It means nothing the linter tests for is broken. Between
> 2026-08-29 and 2026-08-30, five figures scored 100/100 while breaking four of Simi's standing
> rulings, all four of which were already written down. **Read
> `brand/design-rules.md` § THE ENFORCEMENT REGISTER before you present anything**: it lists every
> ruling against the check that enforces it, and the five that NOTHING enforces. `audit.mjs` prints
> those five at the end of every run. Work them by hand. If you are about to show her a figure and
> you have not covered the picture and read the headline alone, you are not finished.

```bash
node scripts/render.mjs   _drafts/<slug>.html <slug>   # -> outputs/<slug>/v##_date_time.png + html + json sidecar
node scripts/audit.mjs    _drafts/<slug>.html          # design linter. >=95, ZERO hard fails
node scripts/figqc.mjs    _drafts/<slug>.html          # figure gate. Only if the piece has hand-authored SVG figures
python3 scripts/drift_audit.py                         # cohesion across the corpus. Monthly, not per piece
```

- **`audit.mjs`** is mode-aware: margins, overflow and clipping, spacing scale, dead space, font allowlist
  plus actually-loaded plus ≥15px floor, WCAG contrast, accent salience against the ground, anti-slop.
- **Declared checks** fire only when the file opts in, which is how a gate enforces a rule it cannot
  infer: `data-quantity="true"` turns on ISOTYPE MODE (key, rounding, equal-sized repeated units);
  `data-lens="empty"` turns on the venn rules (nothing inside the lens, and something outside must carry
  `[data-lens-caption]`). Use the pattern for any new rule.
- **`figqc.mjs`** reads the surface taxonomy, so glyph floors are enforced rather than written down.
  Aspect is a note, not a fail.
- **Then read the PNG back** and judge craft against `design-rules.md`. **The gate cannot see whether a
  figure reads; it only sees whether it is broken.** Loop until it passes AND looks right.

## 7 · BANK — a visual system is not done until its mechanics are registered

Workspace-wide standing rule, and it fires here every time something new is invented:

1. **Register the mechanics** into the Infographic Bible as a record: intent (A1–D7), surface, producer
   (A image-gen never carrying text, B HTML plus audit ≥95), and the named transferable **device**, written
   so someone could execute it without seeing the image.
2. **Point the README back at the Bible print**, so the folder it was built in never becomes a second
   source of truth.
3. **Log the decision** in `visuals.md`, including a solo adopt and its reason.
4. **Say what will register before building it, and report what landed where after.**

---

## Standing notes

- **Plan Mode before any multi-file or hard-to-reverse build.** Research read-only, show the approach,
  wait for go.
- Fonts are self-hosted (`assets/fonts/`), so renders are deterministic offline.
- Outputs are `outputs/<slug>/v##_YYYYMMDD_HHMM.{png,html,json}`. Never overwrite; the version increments
  and every version is kept.
- **Reference imagery lives outside this folder.** Others' work goes to `Reference Library/`, never here.
- Known gap, do not mistake it for coverage: **most templates declare no `INTENT:` comment**, so
  `templates.mjs` cannot route to them by intent and lists them under NO INTENT DECLARED. Run it to see the
  current count. Adding that one comment line to a template you touch is the cheapest possible
  contribution to this folder.
