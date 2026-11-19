# AGENTS.md — read this before you make a picture

This repo is the visual engine for Simi Anand's personal brand (register **KEEL**) and a
venture-neutral data register (**DATUM**). It is the canonical home for all of it.

**This file is the contract, whatever tool you are.** Claude Code, Codex, Cursor, Grok, a local
model — same rules, same commands, same gates. If a tool cannot run the gates, it has not
finished the job; say so rather than presenting the figure as done.

**On conflict:** the Infographic Bible print in `simi-os`
(`Reference Library/Craft Studies/Infographic Bible/`) is upstream of this repo and wins.
`bible-data/` holds read-only vendored copies of the parts the gates read, pinned by sha256 —
never edit those; pull them with `python3 bible-data/repin.py --pull`.

---

## Reading order

1. **`SKILL.md`** — the runbook. Six steps, four of them before a mark is made. Start here.
2. **`visuals.md`** — the law. Intent library (§1), producer routing (§10), colour and accent
   (§13), role contract (§14), caption recipe (§15), surfaces (§16), borrowing law (§17).
3. **`brand/design-rules.md`** — the QA rubric, and **§ THE ENFORCEMENT REGISTER**, which lists
   every ruling against the check that enforces it, and the five that nothing enforces.
4. **`bible-data/DEVICE-SHELF.md`** — 54 devices, 6 laws. Look here *before* `templates/`.
5. **`exemplars/`** — one proven render per template, paired by filename.
6. **`NEXT.md`** — where the last session left off. It is a log; some paths in it predate this
   repo and still say `Projects/Infographic Studio/`.

---

## The one decision that is made wrong most often

**Does this need a picture at all?** Remove the visual; if the point survives intact, it was
decoration. Say so and stop. A session that never returns "this does not need a picture" is
not running the strip test.

---

## Registers — never blend, never cross

| register | files | for |
|---|---|---|
| **KEEL** | `brand/tactile.css`, `brand/tokens.css` | Simi's personal brand **only** |
| **DATUM** | `brand/datum.css`, `registers/datum.css` | venture-neutral; APAS or any venture may use it |
| **EMBER** | `brand/ember.md`, `registers/ember.css` | Simi only, confessional. **v1 is not cleared to ship** |
| **APAS** | `registers/apas.css` | the family business. Never KEEL, never EMBER |

**Tie-breaker:** if the artifact's job is to be *trusted*, DATUM. If its job is to be *liked*,
KEEL. Neither is a default. The surface names the register — not habit, not mood.

**Fonts are enforced, per register, by `audit.mjs`.** Inter and Space Grotesk are banned for
KEEL (Simi's call, 2026-08-25). They remain in DATUM and APAS because both are *defined* as
two-faces-and-no-third with Inter as the body; that is deliberate, not an oversight. Fonts are
self-hosted in `assets/fonts/`, so renders are deterministic offline.

**Accents are re-measured per ground, never carried across.** Butter is 11.52:1 on charcoal and
1.13:1 on cream. A ground flip is a re-measure, not a colour swap.

---

## Surface decides the law

**A surface is the pixel width where the DECISION happens, not the export size.** A YouTube
thumbnail exports at 1280 and is decided at about 168. Five families, 22 surfaces, in
`bible-data/Infographic-Bible_Surfaces_v1.json`.

Declare it on the canvas — `<div class="tz-canvas" data-surface="S3">` — or the gates cannot
judge the piece against its own law. Absent, `render.mjs` infers from aspect and marks it
inferred. **1080×1350 is the S3 poster law, not a global one.** S1 inline is whatever shape the
argument needs; S4 is 16:9.

---

## Commands

```bash
npm install                                        # puppeteer, once

node scripts/templates.mjs                         # live template inventory, with intent + register
node scripts/templates.mjs A5                      # filter by intent code, family, or any word

cp templates/<template>.html _drafts/<slug>.html   # then fill it; keep canvas + footer

node scripts/render.mjs _drafts/<slug>.html <slug> # -> outputs/<slug>/v##_date_time.png + json sidecar
node scripts/audit.mjs  _drafts/<slug>.html        # design linter. >=95 AND zero hard fails
node scripts/figqc.mjs  _drafts/<slug>.html        # figure gate. Only if the piece has hand-authored SVG
python3 scripts/drift_audit.py                     # corpus cohesion. Monthly, not per piece

python3 bible-data/repin.py --check                # are the vendored Bible copies still fresh
python3 bible-data/make-device-shelf.py            # regenerate DEVICE-SHELF.md after a pull
```

Canvas structure differs by family, so read the file you copied rather than assuming: KEEL uses
`.tz-canvas` / `.tz-layer` / `.tz-svg` / `.tz-foot`, DATUM uses `.dat`, the hand-drawn set uses
`.hd-canvas`, and four legacy templates still use `.canvas` / `.ig-*`. `templates.mjs` prints
the register per template.

---

## Hard rules a gate will catch

- **No eyebrow on a figure. Ever.** The headline names the entity; an eyebrow restates
  orientation nobody needed. Checked by `no-eyebrow`.
- **A figure embedded in a piece carries no caption and no source paragraph.** Declare
  `data-embedded="essay"`; `figure-copy-ban` enforces it. A figure that travels alone (S3 share
  card) keeps its caption. A banned caption's source moves to the essay's figure credit line.
- **Declare `data-finding="<entity>,<number>"`.** The headline must contain every token you
  declare. `picture-headline-specificity` hard-fails a missing declaration and a headline that
  drifted off it.
- **Image generation may never render text or numbers.** Text-bearing work is Producer B (HTML
  here). Generated labels are invented, and a wrong number inside a picture never gets
  proofread.
- **Hand-drawn marks come from `assets/js/kleon-marks.js` on top of rough.js, never a
  handwriting font.** The type lock stands; the hand survives in the strokes. Emphasis in a
  mono-weight hand is underline, size or ground — never faked bold.

## Hard rules no gate can catch

- **Every number, quote and credential is real or marked `[VERIFY]`.** Never invent one. Never
  invent Simi's own results or stories.
- **Route every word through the anti-AI language gate.** No em dashes, no emoji, deny-replace
  ("it's not X, it's Y") at most once.
- **Cover the picture and read the headline alone.** You must know exactly what the picture
  proves. If you have not done this, you are not finished.
- **Vary the TYPE across a set, not just the subject.** Five conceptual metaphors in a row is
  decoration with different props. Spread across quantity (ISOTYPE), rank, composition, matrix,
  specimen, timeline, table. If the piece has real numbers and every figure is a drawing of an
  idea, you skipped the data.

> **A 100/100 IS NOT COMPLIANCE.** It means nothing the linter tests for is broken. Between
> 2026-08-29 and 2026-08-30 five figures scored 100/100 while breaking four standing rulings,
> all four already written down. `audit.mjs` prints the unenforced rules at the end of every
> run. Work them by hand.

---

## Borrowing, and banking what you invent

A device found in someone else's corpus crosses into Simi's register only after **fusion with a
second source**, or an explicitly logged solo adopt: a dated line in the `visuals.md` log naming
the device, the single source, and why fusion was declined. Never silent. An outside device
ships as a working native template that passes these gates — never their look recoloured.

A visual system is not done until its mechanics are registered back into the Infographic Bible:
intent (A1–D7), surface, producer (A image-gen never carrying text / B HTML plus audit ≥95), and
the named transferable device, written so someone could execute it without seeing the image.
Say what will register before building it; report what landed where after.

---

## What deliberately does not live here

- **`outputs/`** — 588M of superseded variant renders, and `_drafts/`. Both gitignored.
  `exemplars/` carries one proven render per template instead.
- **`shelf_audit.py`** — the Bible's corpus-health auditor needs its source images and the
  simi-os index, so it stays upstream. The device *lookup* it fronted is
  `bible-data/DEVICE-SHELF.md`.
- **`build_print_pdf.py`** — essay-specific; reads a Substack draft from simi-os
  `Finished Work/`. Stays there.
- **Others' reference imagery** — `Reference Library/` in simi-os, never here. Prose citations
  in `visuals.md` and `brand/` that point at `Reference Library/` are **provenance**, and are
  meant to point upstream. Anything a gate *reads* is in `bible-data/`.
