# Infographic Studio — where we left off (2026-08-25)

> **TWO DEFECTS IN `scripts/stage6.py`, found 2026-08-25 on the first real Stage 6 run.** The orchestrator
> is right about WHAT to build, WHERE it goes and WHICH register. It dropped 6 of 13 backfilled ledger
> candidates on their anchors with nobody telling it which were dead, and it blocked an unsourced number
> until Stage 2 supplied the link. Both defects are in the HOW.
>
> **D1 · It dispatches to five templates that do not exist.** `failure-rail`, `loop-ring`,
> `annotated-specimen`, `ranked-bars`, `ghost-bar` are all absent from `templates/`. The script HAS a
> `HOLD` branch for exactly this, with a correct comment that saying "template None" would look like a
> plan when it is a hole. The branch never fires, because the `TEMPLATE` map assigns every kind a
> non-empty string, so a truthiness check on `r["template"]` always passes. **The dispatch reports clean
> against templates nobody has built.** Fix is either building the five or pointing `TEMPLATE` at real
> files and letting `HOLD` do its job.
>
> **D2 · Its KEEL option proposes an accent that fails the gate.** Every option pair offers
> `reg-keel m-pink m-light`. The GROUND-FLIP COROLLARY in `brand/visual-brand-bible.md` (2026-08-19)
> measures baby pink at **1.42:1 on cream** and 9.15:1 on charcoal, and `accent-salience` soft-fails
> below 3:1. So option A as generated cannot pass `audit.mjs`. The same table carries the fix: the light
> register's usable pink is **deep rose `#b8547f` at 4.01:1**, not baby pink. The option generator
> predates the corollary and needs the ground-flip rule so it substitutes by ground instead of proposing
> one pastel for both.
>
> **Evidence:** `plans/second-clock_DRAFT_v1_visual-plan.json` and its ledger. The one visual built by
> hand that day (`outputs/laundering-chain/v04`) passes audit 100/100 only because it was rendered on the
> DARK ground against the corollary. Following the plan would have failed it.
>
> **Standing lesson, third instance this week:** the ledger has to be WRITTEN as Stages 0 to 5 arm it.
> This run's ledger lived in a run-state markdown file and in conversation, so the first Stage 6 pass
> found 1 visual of 7 and said so in its first line. Backfilling it took ten minutes and immediately
> produced the full plan plus six correct drops.

---

# Infographic Studio — where we left off (2026-08-20)

> **VE14 is CLOSED (2026-08-20).** The Austin Kleon corpus is fully decoded — 52 of 52 images, 50 devices,
> 5 cross-corpus laws. Shelf: `Infographic-Bible_Kleon-Extraction_v1.json` → `device_shelf`; readable view:
> `Craft Studies/Austin Kleon/DEVICE-CATALOGUE.md`. Nothing has crossed into Simi's register yet (§17c).
> Three things from it that change work here: **K42/KL5** — the hand carries the CLAIM at display size and
> machine type carries the ARGUMENT, so his register ports without unlocking KEEL's faces (the standing
> objection in the Kleon README was wrong); **K39** — caption a venn overlap from outside with a leader arrow
> and leave the lens empty, which fixes the text-in-lens crowding `figqc` flags; **method** — re-checking 23
> agent records against pixels found the transcriptions sound but 5 of 23 `form` values wrong, so trust an
> agent's verbatim capture over its classification. `visuals.md` §1 cells C2, C6, C9 and D6 moved off empty;
> A4, B3, B4, C4 and C8 are now known to be unreachable from this corpus.

---

## The 2026-08-19 note (still current below this line)

Pick-up note. Read this first, then `visuals.md` (the rulebook) and `The-Picture-Machine_v1.html` (the map).
Supersedes the 2026-08-12 note, which described an engine that has since grown a head.

---

## The one-paragraph version

The studio used to be a template filler. It is now the bottom half of a larger thing: **THE PICTURE
MACHINE**, a six-step decision spine that decides *whether* a picture should exist and *which* picture,
before anything gets drawn. Two design registers now sit under it (KEEL and DATUM), neither
is the default, and **the surface picks**. A new figure gate enforces size floors that are derived
arithmetic rather than taste.

---

## THE PICTURE MACHINE (named 2026-08-19)

Six steps in three pairs, one loop underneath. Same shape as THE CONTENT MACHINE.

**POINT · STRIP** → is there a picture here at all
**SHAPE · SIZE** → which picture
**DRAW · GATE** → make it, check it
**BANK** → runs underneath, registers every new move back into the Infographic Bible

Four of the six happen before a mark is made. Steps 1 and 2 are the most-skipped and the cheapest.

- Human map: `The-Picture-Machine_v1.html` (DATUM, light).
- **The markdown source does not exist yet.** Building it is the top open task, because the standing rule
  is that the Picture Machine and the Bible are living canon and get updated on every architecture change.

---

## What landed this session

**1 · The Hardeep figure system, decoded.** `Reference Library/Craft Studies/Hardeep Anand/`. The folder
Simi dropped was a reverse-engineered law, not artwork. Produced the decode plus an independent port
analysis, 8 rendered reference figures, and a 7-item metaphor bank keyed to her intent codes.

**2 · The role contract, `visuals.md` §14.** Every figure assigns each element one role: the thing
described, the living element, the insight. **FIDELITY carries the role, not colour and not weight alone.**
The colour option was tested on renders and rejected; the achromatic illustration register stands. Includes
a per-surface looseness dial. Only the inline value is tested.

**3 · The caption recipe, `visuals.md` §15.** 12 to 16 words, flat statement then the turn, never describes
the drawing. Now the fourth slot in the §7 prompt grammar. Nine worked examples in
`outputs/role-contract-proof/`.

**4 · `scripts/figqc.mjs`, the figure gate.** Clipping, text-over-text, text-on-stroke, dead paper,
balance, label width, and the per-surface glyph floor. Found 22 defects across two passes, including six
labels on strokes that eye review missed. Aspect is a note, not a fail, because 0.73 is a print constant
from a 6×9 book page and would fail every 4:5 card by construction.

**5 · The surface taxonomy.** `Infographic-Bible_Surfaces_v1.json`, and `visuals.md` §16.
**Five families, 22 surfaces, classified by DECIDING READ rather than canvas.** A YouTube thumbnail is
exported at 1280 wide and decided at about 168. `figqc.mjs` reads this file, so floors are enforced, not
written down.

**6 · DATUM, register 2 of 2.** `brand/datum.{md,css}` plus a specimen. Forest
ink on bone, Instrument Serif over Inter, light and dark, every ratio measured. **KEEL is no longer the
automatic default.**

**7 · The Bible grew.** 7 reference plates and 7 built pointers. Solved intents 13 → 16.

---

## Four things the arithmetic settled

1. **Two of the old glyph floors were independently confirmed.** Inline was 1.5%, derives at 1.76%. The old
   "hero" was 6.0%, derives at 6.43%.
2. **The old S2 was mislabelled.** Its own description (OG image, under a second, competing with
   everything) is a *link preview*, not an on-page hero. It was a thumbnail surface wearing a hero name.
3. **The 3.5-versus-4.5 argument was a category error.** A carousel is decided twice: cover in a grid
   (~190px, floor 4.74%, 9 words) and interior pages swiped at phone width (~390px, floor 2.82%, 14 words).
   Split the row and the argument dissolves. The cover was the one that needed raising.
4. **The projOS accents do not survive the ground flip.** Gold and jade run 10.6:1 and 10.38:1 on dark and
   **1.89:1 and 1.86:1 on bone**, failing both the 3:1 minimum and the value law. So the register carries
   two accent pairs, one per ground. This obeyed the standing rule in `visual-brand-bible.md` and
   independently confirmed it.

---

## Decisions Simi made, and they are locked

- **The role contract is achromatic; fidelity carries the role.** (Option 3 of 3, chosen on renders.)
- **The caption recipe is the fourth prompt slot.**
- **Four skills, engine on top:** `simi-picture-machine` (owns the broad triggers) · `infographic-studio`
  (the workshop) · `datum` and `keel` (peer skins, narrow triggers only). Canon docs stay
  documents with router entries. **This directly fixes KEEL firing on everything: a skin had claimed the
  front door.**
- **Neither register is canon. The surface names the register.** Tie-breaker: if the artifact's job is to
  be *trusted*, DATUM. If its job is to be *liked*, KEEL.
- **Eyebrows and display italic are DOCUMENT-only, never on cards.** Encoded per family in the surface
  JSON. The KEEL bible's blanket ban was scoped to cards so the two canons agree. Test: delete the eyebrow,
  and if you can still tell which section you are in, it was slop.

---

## ⚑ GAP AUDIT, 2026-08-21 — read this before starting anything

Full report: `Gap-Audit_v1.html` (mirrored to `Finished Work/HTML Dump/`). Compiled from live data, not
recall: `shelf_audit.py`, `templates.mjs`, the Bible corpus build, the surface taxonomy.

**The one gap that outranks everything: only ONE of nine decoded corpora has a device shelf.** The Bible's
build folds in any `*-Extraction_v1.json` carrying a `device_shelf`, and only Kleon has one. Hardeep (89
figures), Codie, Indoc, Tim Urban, Charlie Hills, Lenny, Diagram Design and ISOTYPE are all decoded and all
live as prose in reference documents. Their devices shipped (gap-rows, ISOTYPE mode, DATUM v2, the seven
covers) but **none of it is queryable**, so you cannot ask what you hold for an intent and see every
creator's answer. The printed Bible shows one shelf and reads as if it were the library.

Closing it is mining work, not engineering: one JSON per corpus in the Kleon shape. No code changes.

**The rest, ranked:** 8 of 54 devices executable · 35 of 55 templates declare no `INTENT:` · 5 intents with
no source at all (A4, B3, B4, C8, D7) · no PROSE surface in the taxonomy · most deciding-read widths still
estimates · no skill installed so routing depends on the index · Picture Machine has no markdown source ·
128 existing renders never audited against the intents · one `mine` pointer per intent · the claim page
blocked on two taste rulings.

**Suggested first three:** give Hardeep a device shelf · add the `INTENT:` line to 35 templates · rule or
park the claim page.

---

## ⚑ OPEN TASTE QUESTION — the prose claim page (raised 2026-08-20, REFRAMED 2026-08-21)

**2026-08-21, Simi after seeing the four-way test:** *"I don't know, and we can refine this one. If we ever
generate this type of quote card with this prose, I think I would rather have a dark mode than this one.
It looks very plain and boring and doesn't get me intrigued to read. Maybe a dark background of charcoal
grey or dark maroon would have looked better."*

**That reframes the question and it is more useful than the body-face argument.** The complaint is not
really the face. It is that a cream page of prose **does not earn a read**. Three things follow, and only
the first is already done:

1. **The charcoal dark mode already exists** and she has not seen it in this test. `kleon-claim-page-ink`
   is `#292826`, which IS charcoal grey. Every cell of the four-way sheet was cream, so the comparison she
   reacted to never included the dark build. **Show her the INK render before doing any more work here.**
2. **DARK MAROON DOES NOT EXIST IN EITHER REGISTER.** KEEL has oxblood `#7c1d1a` as an ACCENT on cream, not
   as a ground. DATUM has bone, forest and graphite. A maroon ground is a **new register-level proposal**,
   not a template tweak, and it must not be invented into canon off one sentence. If she wants it, it needs
   the full ground treatment: measured ink contrast, an accent pair that survives it, and a decision about
   which register owns it, or whether it is a third.
3. **The body-face finding still stands and is independent of ground.** Fraunces sets the same 71 words in
   6 lines against Inter's 9. Whatever ground wins, the serif is the more compact and more page-like body.

**Ruling still open on BOTH axes.** Do not ship a publishable artifact off this template until the ground
and the body face are both ruled.

### The original body-face question (2026-08-20, evidence closed 2026-08-21)

**Simi's words, verbatim:** *"Looks like AI slop. I don't know why I don't like the body font."* On the
Inter build of `kleon-claim-page`. **She has not ruled a fix and does not yet know the reason**, so nothing
below is a decision. It is the evidence a revision session should start from, and the hypotheses are
ordered by how much support they actually have.

**What is NOT in question:** the dek decision itself. That was tested and ruled for a one-line standfirst
under a headline. What is in question is whether it holds when the same spec is stretched over prose.

**H1, strongest, and it is provenance rather than taste.** *The port drifted off its own source.* Both
instances of K42 in the corpus (`4.31.26`, `4.25.36`) carry a SERIF body under the hand claim. Moving the
body to a grotesque moved the template away from the device it implements, and the reason the device works
may be the face contrast, not just the scale contrast. Evidence: `split-scale` now sits at exactly 2.5x,
the gate floor, because scale is doing work that face contrast used to share.

**H2.** *A standfirst spec stretched into body copy.* `.tz-dek` is 31px / 1.28 / -.022em, designed and
tested for one or two lines. This template runs two paragraphs at that face with the tracking still tight.
Nine even-coloured lines of tightly-tracked grotesque at a wide measure, with no italic and one weight
available, is close to the exact texture of generated web copy. **The register has already been here once:**
the 2026-08-20 dek entry records that a third option keeping Inter but going smaller and airier read as the
MOST corporate of the set, and concluded the SETTING was the culprit rather than the face. That conclusion
was reached for a dek. It has never been tested for prose.

**H3.** *The italic loss flattened the paragraph.* Inter ships at weight 400 with no italic, so the only
emphasis available is the drawn underline. A paragraph with no italic and no weight variation has one
texture the whole way down.

**THE TEST RAN 2026-08-21. Evidence below; the ruling is still Simi's.**

Six variants rendered, same copy and same claim throughout, all judged at 680px. The first sheet was
confounded and had to be rebuilt: **`.tz-dek.alt` is two classes (0,2,0) and outranks `.arg` (0,1,0)**, so a
per-template size override lost silently and every serif cell came out at 26px while every sans cell came
out at 31px. Face and size had been moving together. The corrected sheet holds full ink, normal tracking
and 1.5 leading across a clean face x size grid.

| | Inter | Fraunces |
|---|---|---|
| **26px** (16.4px in column) | 9 lines, block 295px | **6 lines, block 217px** |
| **31px** (19.5px in column) | 10 lines, block 394px *(as built)* | 7 lines, block 293px |

**H1 CONFIRMED, and it is measurable rather than a matter of taste.** At an identical nominal size Fraunces
sets the same 71 words in **6 lines against Inter's 9**, roughly 33% more compact. The sans version
therefore produces a visibly larger slab of evenly-coloured text, and that slab is what reads as generated
copy. The face is the dominant variable.

**H2 LARGELY REFUTED for prose.** Opening the tracking to normal and the leading to 1.6 barely moved the
Inter cells. The register's earlier finding that the SETTING was the culprit holds for a one-line
standfirst; it does not transfer to two paragraphs.

**Size is the second variable.** The built version is the worst cell in the grid: largest block, and the
claim-to-body ratio falls to 2.52x against 3.00x at 26px.

**Recommendation, pending Simi's ruling:** Fraunces 26px, full ink, normal tracking, 1.5 leading. That is
`class="arg tz-dek alt"` plus a full-ink override at matching specificity. Full ink rather than the shipped
alt's `--ink-soft`, because the dek diagnosis was that the body should stop deferring, and that part of the
diagnosis does transfer.

Variants live in `_drafts/` and rendered to `outputs/bodyface-*`. Once ruled, the ruling goes into
`brand/design-rules.md` first, per the studio rule, before the CSS.

**Do not ship a publishable artifact off `kleon-claim-page` until this is ruled.** Both template files
carry the same flag at the top.

---

## HANDOFF — the Kleon queue, written 2026-08-20 for a FRESH chat

The shelf audit ran and the report is `Craft Studies/Austin Kleon/Reference_Austin-Kleon-Shelf-Audit_v1.html`.
Re-run it any time: `python3 "Reference Library/Craft Studies/Infographic Bible/shelf_audit.py"`.

**Verdict: structurally complete, zero orphans. The gaps are verification, execution and reach.**
Reach is now half-fixed (`SKILL.md` rewritten, `templates.mjs` added). The rest needs clean context,
because it is image-heavy and image reading is the most context-expensive work in this studio.

Do these in order, in a new chat, starting from this block:

1. ~~**Verify the 22 unchecked records.**~~ **DONE 2026-08-20. 52 of 52 now pixel-verified.** It paid for
   itself: **4 devices nobody had catalogued** (K51 portrait credit, K52 repeat-and-swap-one-word,
   K53 quote-as-checklist, K54 the diegetic sign), **one new law** (KL6, structure is demoted with a third
   value), 9 form corrections, 3 transcriptions that had been marked "body copy not transcribed" when the
   hand lettering WAS the device, and **three of the four not-a-device rulings overturned** — including a
   "body prose page" that is a second instance of K42. Standing lesson, now in the shelf metadata: trust an
   agent's verbatim capture, distrust its classification, and never rule on a file you have not opened.
2. **Backfill `device_id` on all 52 records** (mechanical, same file, so bundle with 1). Today you can go
   device → images but not image → device.
3. **Add `kind: "mark"` to K10, K11, K20.** They are materials, not compositions, so no A1–D7 code fits and
   an empty `intent` makes them invisible to every intent lookup.
4. ~~**Build K42 into a template.**~~ **DONE 2026-08-20.** `templates/kleon-claim-page.html`, 100/100,
   with the split enforced by four `audit.mjs` checks and negative-tested. It fills the one structural
   hole in the set: nothing else carried a paragraph. Solo adopt logged in `visuals.md` under §17c.
   **New open item it exposed:** the surface taxonomy has no PROSE surface. `label_word_budget` governs
   labels on a diagram, and a reading page is a different measure, so the body size had to be derived
   from the glyph floor instead (≥19px on a 1080 canvas to survive the 680px column). Either the table
   gains a `body_min_px` per surface, or reading pages get their own family.
5. **The `INTENT:` comment gap.** `node scripts/templates.mjs` lists every template that declares none, so
   it cannot be routed to by intent. Most of the list, quote, tactile, hand-drawn and legacy families.

**Do not re-derive:** the corpus is 52 images (53 files, one PDF duplicate), 52 records, 50 devices,
5 laws, 7 devices built. The device shelf is `device_shelf` inside
`Infographic-Bible_Kleon-Extraction_v1.json`, the JSON is the source of truth and `DEVICE-CATALOGUE.md`
is its readable twin. A4, B2, B3, B4 and C8 are unreachable from this corpus and always will be.

---

## OPEN — in the order that unblocks the most

1. **Measure the real essay column width.** Two minutes. Turning the floors on failed the nine approved
   figures by a hair (1.57% against 1.76%). Either the floor is right and labels go from 12.5 to 15 units,
   or 680px is a generous estimate. **This is blocking and everything downstream inherits the number.**
2. **Write the Picture Machine markdown**, and regenerate its HTML against the new taxonomy.
3. **Four skills into `simi-skills`** (folders on main, not a branch), then confirm the push works end to
   end. Then regenerate and push the Notion skill-registry projection.
4. **Four router entries** in `source-of-truth-index.json`: the rulebook, the Bible, the studio, the Kleon
   decode. **Until this exists the whole machine is invisible to a fresh session.**
5. ~~**Teach `audit.mjs` the DATUM register.**~~ **DONE 2026-08-20** — built as `scripts/datumqc.mjs`, a page-shaped sibling rather than a branch inside the canvas-shaped poster linter. 28 checks, law in `brand/datum.md` §24. Its first run failed both DATUM artifacts and found three faults in the bible itself. Superseded text: it encodes KEEL only, so a DATUM artifact passes
   by accident rather than by check.
6. ~~**Fix the stale Kleon README.**~~ **DONE 2026-08-20 with VE14** — see below.
7. **Audit the 128 existing renders against the intent catalogue.** Simi's own open question, still open.
8. ~~**Build K39 into the venn templates.**~~ **DONE 2026-08-20.** There were no venn templates, so this
   built the pair: `kleon-venn.html` (INK, S3) and `kleon-venn-bone.html` (BONE, S1), both 100/100, with
   the empty-lens rule enforced by two hard `audit.mjs` checks rather than written down. Solo adopt logged
   in `visuals.md` under §17c.
9. **The Bible's intent schema holds one `mine` pointer per intent.** A5 now has two built devices
   (`kleon-quadrant`, `kleon-venn`) and the second has nowhere to live, so the Bible spread will keep
   showing the quadrant as if it were the only one. Either `mine` becomes a list or the spread learns to
   show a primary plus alternates. Not urgent, but it will silently under-report the build from here on.

---

## Flagged, not blocking

- **Most `deciding_read_px` values are ESTIMATES**, labelled as such in the JSON. Replacing one takes two
  minutes: open the surface on the device you use, screenshot, measure the image width. Do not quote them
  as fact until measured.
- **Three of four fidelity ratios are untested.** Only the inline surface was calibrated.
- **The display-italic ruling was inferred, not stated by Simi.** Flagged in the register bible §11.
- **Eight intent cells are still empty:** B3, B4, C4, C6, C8, C9, D6, D7.

---

## Concurrent-session note

A second session worked the same folder tonight (Austin Kleon devices). Verified and adopted from it: the
ISOTYPE law (more pictograms at the same size, never one enlarged, so escalating scale is banned for
quantity claims), the provenance discipline (every device labelled EXTRACTED / DERIVED / INVENTED), and
its ground-flip law. It also fixed two real bugs in `audit.mjs`. Its deferred item VE1c, which register
fires on which surface, **is answered by `visuals.md` §16** and it should fold into that rather than
re-derive.

**Coordination rule that saved us: targeted edits only, never full-file rewrites on shared canon.**
`visuals.md` reported concurrent modification twice.

---

## How to run

```
cd "Projects/Infographic Studio"
node scripts/render.mjs <html> <slug>   # -> outputs/<slug>/vNN.png
node scripts/audit.mjs  <html>          # design linter, >=95, KEEL only for now
node scripts/figqc.mjs  <html>          # figure gate, reads the surface taxonomy
```
