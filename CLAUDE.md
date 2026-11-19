# Infographic Studio — operating rules (auto-loads when working in this folder)

> **The cross-tool contract is [`AGENTS.md`](AGENTS.md). Read it first.** It holds the rules that
> every tool shares: the registers, the surface law, the commands, the gates, the hard bans.
> This file is the deeper standing context — register internals, the reference-library map, the
> known gaps — and it does not restate what `AGENTS.md` already says. One rule, one home.
>
> **This repo is canon for the visual engine.** The Infographic Bible print in `simi-os` is
> upstream of it and wins on conflict; `bible-data/` holds pinned read-only copies of the parts
> the gates read. Extracted from `simi-os/Projects/Infographic Studio/` on 2026-11-19.

This studio turns a one-line prompt into a **publishable, on-brand infographic**: prompt → KEEL-seeded HTML/CSS → QA loop → **1080×1350 PNG** you own and post. KEEL work here is Simi's personal brand only and never APAS; **DATUM work is global** and may be used for APAS, One Water, or any venture (APAS keeps OBSIDIAN/AURUM for its own register).

## THREE REGISTERS, and none is the default (2026-08-19; DATUM went global 2026-08-20; EMBER added 2026-08-22)
- **KEEL** (warm cream, riso, Bricolage + **Editorial Today** body serif + **Casual Human** the hand, the highlight mark): `brand/tactile.css`, `brand/visual-brand-bible.md`. Warm, tactile, playful. **2026-08-25: Editorial Today superseded Fraunces on body (`--tz-body`/`--r-label`) and Casual Human superseded Shantell Sans on the hand — both Simi's own licensed faces. Body role only; display, dek and the quote card are unchanged. Rules: `design-rules.md` §§ THE BODY SERIF, THE HAND.**
- **DATUM v2 — GLOBAL** (Instrument Serif + Inter, one gold one jade, **three grounds**: BONE light `.dat`, FOREST dark `.dat.dark`, **GRAPHITE neutral charcoal `.dat.graphite`**): `brand/datum.css`, `brand/datum.md`, specimens at `brand/datum_specimen.html` (bone) and `Finished Work/Brand & Design/DATUM_Graphite-Specimen_v1.html` (graphite). Quiet, exact, editorial.
  - **Scope is GLOBAL as of 2026-08-20** (Simi's ruling): legal on Simi, APAS, One Water, any venture. A scoped exception covering **this register only** — KEEL stays Simi-only, OBSIDIAN/AURUM stay APAS-only. Global means it may be *used* anywhere, never *blended*.
  - **v2 added what the register was missing**, fused from the Indoc Systems extraction per `visuals.md` §17c: §12 headline tiers (size encodes speech act; a CLAIM must be a complete declarative sentence), §13 the tracking curve, §14 the lightness ladder (elevation is value, not a border), §15 the accent budget (three jobs, under 1% painted area), §16 the motion vocabulary (**it previously had none**), §17 the hero object, §18 the component set, §19 the icon scale, §20 optical depth over grain, §21 the restraint doctrine.
  - `assets/fonts/fonts.css` now declares **Instrument Serif** (roman + italic). It never did before 2026-08-20, so every artifact in this register had been silently falling back to Georgia since the register was created. If a DATUM render looks wrong, check this first.
- **EMBER v1 — SIMI-ONLY** (one deep ground at ~90% of the frame, Playfair Display **italic as the default not the emphasis**, justified body, floating text block, zero ornament): `registers/ember.css`, `brand/ember.md`, specimen at `brand/ember_specimen.html`. Close, confessional, believed.
  - **v1 is a DELIBERATE DUPLICATE** of the @her.thirties system, measured 2026-08-22 and recorded in `Reference Library/Craft Studies/Her Thirties/`. Simi asked for the duplicate as a base to build on. **It is NOT cleared to ship**: a register one hue away from its reference is imitation with a paint job, and this one is currently zero hues away. `ember.md` §0 tables exactly which four values are theirs (must move) and which four are already EMBER's own.
  - **The four rules ARE the register**, and they survive any palette change: one ground at ~90% painted area · italic default with no bold anywhere, emphasis by size and position only · the text block floats and the empty area below it is structural rest · nothing ornamental (`--r-stroke`, `--r-shadow`, `--r-texture` all zero, and that is load-bearing).
  - **The mark swaps by ground.** Salmon `#E8A08C` reads 8.60:1 on oxblood and 1.77:1 on bone; brick `#7C1810` reads 8.74:1 on bone and **1.74:1 on oxblood**. `.reg-ember.g-bone` re-points it. This is the thing most likely to be got wrong.
  - EMBER is **bad at data** by construction: no chart language, no second series colour, no legal way to paint areas. A bar chart in EMBER is a DATUM artifact wearing the wrong clothes. **No `emberqc.mjs` exists yet**, so `audit.mjs` will not catch a register violation.
- **The SURFACE names the register**, never habit and never mood. The table is `visuals.md` §16. Tie-breaker, by the artifact's job: **liked → KEEL · trusted → DATUM · believed → EMBER.**
- **Never blend two registers in one artifact.** KEEL and EMBER never cross into APAS. **DATUM may** — it is the global register as of 2026-08-20. Blending is still banned everywhere.
- Accents are re-measured per ground. The bright projOS gold and jade FAIL on bone (1.89:1) and are display-flourish only there. Details in the register bible §4.

## DELIVERABLE DOCUMENTS are not artifacts, and they have their own palette set (2026-08-22)

A **register** (KEEL / DATUM / EMBER) dresses a published artifact. A **document** is what Simi READS
to make a decision: plans, decodes, reports, option grids, strategy docs, session handoffs. Those get
`brand/doc-modes.css`, not a register.

- **THE LAW, Simi's ruling:** every HTML generated for her, **internal or external**, ships with
  **every mode** in that file and a **visible picker**. She clicks and chooses; the generator does not
  choose for her. Never hand-write a palette into a document.
- **Run it, do not remember it:** `python3 scripts/docshell.py <file.html>` injects the base64 fonts,
  the whole palette set and the picker. Idempotent, so it is safe on every save, and re-running is how
  a `doc-modes.css` edit propagates into documents already written.
  `python3 scripts/docshell.py --check <file.html>` verifies and changes nothing.
- **Six modes**: MIDNIGHT (default, navy + sand) · INK · PORCELAIN · SLATE · **OXBLOOD** · FOREST.
  MIDNIGHT/INK/PORCELAIN/SLATE were measured off Simi's Pinterest saves; OXBLOOD is EMBER's ground kept
  as a document option; FOREST is the original DATUM chrome. Initial pick follows `prefers-color-scheme`
  and the choice is remembered per document.
- **Roles are semantic and identical in every mode** so a document re-colours with nothing hard-coded:
  `--paper --card --raised --ink --ink2 --dim --mark --ok --alarm --line --line2`. `--mark` is the one
  thing being pointed at. A document that hard-codes a hex will not re-colour, and `--check` fails it.
- **Documents are diagram-first.** If an argument can be a picture it must be a picture, above the prose
  that explains it, as inline SVG using the role variables. A table is the fallback, never the primary.
  Open with ROI (what decision this unblocks, what it is worth, what ignoring it costs), never with contents.
- **OXBLOOD the doc mode is not EMBER the register.** The mode adds `--ok` and `--alarm` because a
  document needs three separable signals; EMBER stays monochrome. Never copy those two back into
  `registers/ember.css`.
- These docs run a **larger accent budget than published DATUM artifacts**, a deliberate documented
  deviation. Do not claim datumqc compliance on them.

## The brand layer is EDITABLE and evolving
- The look is **seeded from KEEL** but owned here: `brand/tokens.css`, `brand/infographic.css`, `brand/design-rules.md`.
- `brand/design-rules.md` **is the QA rubric.** When the look changes, edit it there FIRST, then the CSS. Log the change in its Revision log.
- KEEL canon in `About Me/` is never edited in place. A keeper revision here flows back to KEEL only on Simi's explicit sign-off (propose, never auto-edit canon).

## STAGE 6 — the Essay Engine handoff (built 2026-08-20)

For a visual belonging to a PIECE rather than a one-off poster, the entry point is the orchestrator,
not this workflow:

```
python3 scripts/stage6.py <locked-draft.md>          # consume ledger + beat-scan -> Visual Plan
python3 scripts/stage6.py <locked-draft.md> --dispatch   # only after "ratified": true
```

It consumes the **Visual Ledger** the Essay Engine arms across Stages 0-5
(`plans/<slug>_visual-ledger.json`), reconciles it against the locked draft (a candidate armed at
Stage 3 that got cut in revision is dropped), beat-scans for what the ledger missed, and emits
`plans/<slug>_visual-plan.json` with intent, surface, producer, template and **two options** per
visual. **It refuses to dispatch until the plan is ratified.** The strip test is surfaced, never
auto-applied: a script that silently drops a visual is worse than one that asks.

Without a ledger it runs on beat-scan alone and says so — Stage 6 is designed to be starved, because
a beat-scan cannot recover a metaphor that was never logged.

## Workflow (every infographic)
1. **Plan first.** Read `brand/design-rules.md`. Pick the template (`numbered-list` / `comparison` / `steps` / `stat`) and the pillar → candy (AI/Tech=blue, Money/Career=lime, Culture=pink, Body/Health=yellow). Draft the brief (headline ≤6 words for UPPERCASE, or 7+ sentence case; one Caslon italic accent word; 3–6 points). **Align with Simi before writing code.**
2. **Copy gate.** Run the copy through **`anti-ai-language-gate`**. No em dashes, no emoji, deny-replace ≤1. **Every number is real (proof bank) or `[VERIFY]`.** Never fabricate a stat/quote/credential on a publishable asset.
   **This fires on TEMPLATE copy too, not only on a finished piece.** A template's demo headline and
   subline get read, screenshotted and copied forward into every artifact built from it, so slop there
   propagates. Gate the words BEFORE the first render, not after the picture looks right. Cost of
   learning this: `gap-rows` shipped four variants carrying "not where it started, not where it landed,
   how far it had to travel", a `not this, not that, but this` T1 ban, through both design gates and
   past three review passes. The design gates cannot read. **It applies in every register**, KEEL and
   DATUM alike, because it governs words rather than looks.
3. **Build.** Copy the chosen `templates/*.html` and fill it. Keep the `.canvas`, `.ig-head`, `.ig-body`, `.ig-foot` structure and the footer (headshot + name + handle).
4. **Render + AUDIT.**
   - `node scripts/render.mjs <html> <slug>` → writes `outputs/<slug>/v##_<date>_<time>.png` (+ html twin + **`.json` sidecar**).
   - **Declare the surface** on the canvas element: `<div class="canvas" data-surface="S3">`. S1 inline · S2 hero/cover · S3 social card (4:5) · S4 video frame (16:9). Absent, render.mjs INFERS it from the aspect and warns. The sidecar is what lets the gates judge a render against its own law: **1080×1350 is an S3 poster law, not a global one**, and an S1 inline figure owes a different aspect entirely. Without it, `drift_audit.py` reported nine legitimate inline figures as off-canvas — the same class of error as the 0.73 print constant hard-failing every 4:5 card.
   - `python3 scripts/drift_audit.py` → the **cohesion check** (ported from the Lenny corpus study): distinct dominant colours, modal crop share, white share. Scores publishable folders only; `_`-prefixed folders are swatches and mode tests and are excluded by tier. Run it monthly — it catches drift before a qualitative review would.
   - `node scripts/audit.mjs <html>` → the **design linter** (mode-aware): canvas/margins, overflow/clipping (hard), spacing scale + dead-space, font allowlist + font-loaded (hard, catches silent fallback) + ≥15px floor (hard), WCAG contrast, one-candy, no-emoji/shadow/monospace, gradient budget. Enforces `references/visual-principles.md`. Must be **≥95 with zero hard fails**.
   - `node scripts/figqc.mjs <html>` → the **figure gate**, for any piece containing hand-authored SVG figures. Checks viewBox clipping, text-over-text, text-on-stroke, dead paper, left/right balance, label width, and the **per-surface glyph floor** (the `min_glyph_pct` values from the Infographic Bible, enforced for the first time). Exits 1 on any hard fail. Declare `data-surface="S1".."S4"` on each `<svg>`; absent means S1. A zoom crop of a single mark declares `data-swatch="true"` to opt out of composition rules while clipping and collision still apply. **Aspect is a note, not a fail** — the 0.73 constant is a print law from a 6×9 book page and would fail every 4:5 social card by construction. What replaces it: a tall frame buys MORE labels, never LONGER ones, so short labels stacked. Skip the gate only when the piece has no drawn figures.
   - `node scripts/datumqc.mjs <html>` → the **DATUM register gate**, for any artifact in the DATUM register (declare `class="dat"`, `"dat dark"` or `"dat graphite"` on the root). 28 checks: ground ink, two families, no KEEL material, **the tracking curve**, the empty middle, CLAIM-is-a-sentence, EVIDENCE-is-numerals, four radii, ambient-shadow-only, the sub-1% accent ceiling, reduced-motion, hover-opacity-only, one hero object and achromatic, zero photographs, no gradient, no grain, the icon scale. Hard fails block; pass is zero hard and ≥95. `data-swatch` opts an element out of the accent-as-fill rule, same as figqc. **This is the gate `audit.mjs` cannot be:** audit.mjs is canvas-shaped and DATUM artifacts are page-shaped. Law is `brand/datum.md` §24. Run it on DATUM work; run `audit.mjs` on KEEL posters.
   - **Read the PNG back** and judge craft against `design-rules.md`. Fix the HTML, re-render, re-audit. **Loop until the audit passes AND it looks right before showing Simi.** The gate cannot see whether a figure *reads*; it only sees whether it is broken.
5. **Present** the PNG. Iterate conversationally ("bigger headline", "swap to lime", "reword point 3") → re-render. Every version is kept.

## COVERS — the format decides the device (2026-08-20)

A cover is surface **S2** and its device is chosen by the ARTICLE FORMAT, not by mood. Seven formats,
seven covers: `templates/cover-f1-claim` · `f2-tool` · `f3-scene` · `f4-struck` · `f5-receipt` ·
`f6-collision` · `f7-plate`. Shared chassis in `brand/cover-base.css` (role variables only).

**The rule does NOT live here.** It lives in `Projects/Content/Channels/Substack/Substack_Format-Bible_v1.md`
§1, because which format gets which cover is a content-strategy decision the essay engine has to read.
This folder owns the templates; that bible owns the mapping. Do not restate the mapping here.

**The one decision that comes first: does this cover serve the ARTICLE or the SERIES?** Measured from the
Codie corpus, one in four of her covers is deliberately not about the article — it names the series
instead. Article-serving covers take a device (F-1 to F-6); series and freebie covers take the plate (F-7),
and a generic ground is correct there rather than a compromise.

**Register is KEEL** (Simi's ruling 2026-08-20), chosen so the covers read as neither the AI-bro dark-tech
look nor as Codie's teal-on-charcoal. A register one hue away from your reference is imitation with a paint
job (`visuals.md` §17c).

## Rules that never bend
- **S3 posters:** canvas exactly **1080×1350**, exported 2×. Content fills the frame, **no dead space**. This is a *surface* law, not a global one — an S1 inline figure is whatever shape the argument needs, and S4 is 16:9. Declare the surface; the sidecar is what stops the poster rule being applied to a figure.
- **One candy per poster** (the `--tint`); candy never colors body text.
- Bricolage display headline; **one** Libre Caslon italic accent word max; Inter body ≥16px.
- Pill chips, **no monospace labels**. **No emoji, no box-shadow.** Footer always visible.
- Naming: outputs are `outputs/<topic-slug>/v##_YYYYMMDD_HHMM.{png,html}`. Never overwrite; version increments.

## MARKER MODE — the third mode (2026-08-25)

`brand/marker.css`, class `.mk-canvas`, face **Walona Handraw** (Simi's own). **One hand does
everything and hierarchy is size and weight alone** — that is the mode, not a look. It earned it
on capability: the only hand here with a real lowercase that still reads at 14px, so it can hold
a whole surface without the hand-drawn mode's committee of Shantell + Caveat + Casual Human.
For explainers, story frames, personal asides, newsletter figures. **Never for data** — a marker
hand carrying a statistic reads as invented. **HARD RULE: no accented characters.** The face maps
40 of them to their bare letter silently, and this mode sets body copy, so `audit.mjs` gates it
with `marker-no-accents`. Also live on the site as `--font-tz-marker` + the `.mk` scope, where
there is NO gate. Law: `brand/design-rules.md` § MARKER MODE.

## NEW TYPEFACE? RUN THE BUY-CHECK FIRST (2026-08-25)

`python3 scripts/typecheck.py <font-or-dir> [--emit-css "Family Name"]` — **before** a face is
wired into a token, a template or `fonts.css`. It measures family-naming splits, accents that
are mapped to the bare letter, unicase, whether the weight ladder is real, the hairline in px
(which is where a body floor actually comes from), and whether the italics are drawn. Exits 1
on a hard finding. Law + rationale: `brand/design-rules.md` § THE BUY-CHECK. A finding does not
disqualify a face; it decides its role, which then gets written next to the token.

## Files
- `brand/` — tokens, infographic CSS, design-rules (the rubric). `assets/` — `headshot.png`, `fonts/`, `logos/`.
- `templates/` — the 4 layouts. `scripts/` — `render.mjs`, `audit.mjs`, `figqc.mjs`, `qa-check.mjs`. `outputs/` — renders. `references/` — Charlie Hills teardown + figures.
- `visuals.md` — the communication-intent library. **§14 is the role contract** (described / living / insight, carried by fidelity, achromatic, per-surface looseness dial) and **§15 is the caption recipe** (the fourth prompt slot). Both are law for any piece with a drawn figure. Approved 2026-08-19.

## Reference imagery lives OUTSIDE this folder (rule, 2026-08-18)
Others' infographics are reference, not build files. **Never store inspo screenshots here.** Homes:
- `Reference Library/Design Systems/Infographic Reference/` — the general shelf (Codie Sanchez, Jun Yuh, unattributed), catalogued in its README.
- `Reference Library/Craft Studies/<Name>/` — one artist's whole body of work (e.g. `Austin Kleon/`, `Tim Urban/`).
- `Inbox/Unsorted/` — anything untriaged. Run the intake ritual, don't dump it in the studio.

`references/` in THIS folder holds only what the engine and its docs actually read (Charlie Hills, MarTech). Keep it that way.
- Full runbook: `SKILL.md`.
