# Simi Visual Engine — Spec + Visual Brand Bible (v1)
### The source-of-truth that lets visuals be produced on-brand, agnostically, as a pipeline. 2026-08-11.
### Companion to the Essay Engine (fills its empty Stage 6 · VISUAL). Builds ON the existing Infographic Studio.

---

> ## CURRENCY NOTE (2026-08-20) — read this before using anything below
>
> **This doc owns PLACEMENT: where a visual goes in a piece, and how Stage 6 dispatches.** It no
> longer owns the visual law. Everything about what a visual *is* moved to `visuals.md` and this
> file's older vocabulary ("hand-drawn vs sharp", pillar colour) predates it. Route these to canon:
>
> | If you came here for | Go to |
> |---|---|
> | what job a visual does (the 25 intent codes A1–D7) | `visuals.md` §1 |
> | which element is described / living / insight, and how loose it may be | `visuals.md` §14 |
> | the caption recipe (the 4th prompt slot) | `visuals.md` §15 |
> | which surface (S1–S4) and its legibility budget | `visuals.md` §16 |
> | whether a borrowed device may enter the register | `visuals.md` §17 |
> | the small identity/provenance marks a frame needs | `visuals.md` §18 |
> | palette, type, texture per register | `registers/*.css` + `registers/_roles.md` |
> | accent / light-dark / loose-tidy variants | `registers/modes.css` |
>
> **The two-shelf rule (§17c) applies to everything here:** a decoded device does not enter Simi's
> register by being useful. It crosses only on fusion with a second source, or a logged solo adopt.

---

## 0. WHY THIS EXISTS (the one job)
Simi should never sit staring at a finished essay wondering "what visuals go here, what should they look like, and how do I make them without it looking like everyone else." This engine reads a **locked** piece and returns a **visual plan + the visuals**, all in one recognizable hand, every time. It puts her taste into words so the machine can run it independently.

**Founding rules (inherited):**
1. **Visuals come LAST, on locked writing.** No mid-draft `[INFOGRAPHIC]` placeholders. Structure and voice first, visuals as an ordered layer (Essay Engine law).
2. **The graphic IS the argument.** Strip the visual; if the point survives unchanged, it was decoration and it's cut. If the point is *clearer* with it, it earns its place (Tim Urban law, already in `references/visual-principles.md`).
3. **Every visual teaches or proves.** Never decorates. This is also the brand-fit law (§5).
4. **One hand, always.** Palette + type + texture + the earns-its-place gate make ten visuals unmistakably one publication.

---

## 1. THE MENTAL MODEL (how a writer + designer + marketing team actually think)

They do **not** write, then decorate. They run passes, in this order:

1. **Lock the argument** (draft done). Only now do visuals begin.
2. **The HERO is a marketing decision, not a decoration.** It is the scroll-stopper + the share/OG unit. It is ideated from the ONE thesis as a *metaphor* — the "underneath" made visible — before any body visual.
3. **Read the locked draft and tag each beat with a visual JOB** (the reader's need at that point), not a picture. The six jobs:
   - **STOP** — the open needs a scroll-stopper.
   - **EXPLAIN** — an abstract idea / a coined framework needs to be made legible.
   - **PROVE** — a claim or number needs evidence.
   - **STICK** — a line is quotable → make it a shareable unit.
   - **RELATE** — an abstract point needs a concrete, familiar scene.
   - **RESET** — a heavy / ranty / dense stretch needs a pattern-interrupt before the reader drops.
4. **Assign the TYPE** that does that job (§2). Not every section gets one.
5. **Choose the MODE** (paper + palette axes) + pillar color for consistency (§4).
6. **Place for rhythm/retention** — hero at top; a visual/interrupt roughly every screen, denser where the content is heavy; quote card at the turn or the most-quotable line; data at the claim that needs proof; framework diagram at the payoff.
7. **Gate** — earns-its-place + clarity + brand consistency + anti-slop.

The designer's whole discipline compresses to one question: **"Would a smart friend draw this on a napkin to explain it to me?"** If yes → clear, warm, valuable. If it reads like a McKinsey slide → too cold, redraw. If it teaches nothing → cut.

---

## 2. THE VISUAL-TYPE TAXONOMY (job → type → producer)

The reference set (Contrarian Thinking + Codie) is not four thumbnails; it is **four types unified by one system.** The full taxonomy:

| # | Job | Type | What it is | Producer | Status |
|---|-----|------|-----------|----------|--------|
| 1 | STOP | **Hero illustration** | one conceptual metaphor scene (the CT thumbnail) | image-gen harness (Higgsfield/nano-banana), the cream+ink+pastel style | **NEW — build** |
| 2 | EXPLAIN | **Framework diagram** | a coined framework or mental-model contrast as a diagram (the "Managing Everything vs Creating a System" ref) | Infographic Studio, hand-drawn `annotated-diagram` | partial |
| 3 | RELATE | **Artifact comparison** | a familiar object holding the point (two phones of texts; a receipt; a DM) — "Energizing vs Exhausting Clients" ref | Infographic Studio, **new `artifact` archetype** | **build** |
| 4 | PROVE | **Data viz** | one real number made visual, hand-drawn or sharp | Infographic Studio + the `dataviz` skill, from real data | **connect** |
| 5 | STICK | **Quote / pull card** | a sticky line, built to be screenshotted (the Codie ref) | Infographic Studio, `quote-card` | exists |
| 6 | RELATE | **Unit-grid / magnitude** | one unit tiled to scale until the magnitude is *felt* | Infographic Studio, `unit-grid` | exists |
| 7 | RESET | **Pattern-interrupt** | a GIF, a meme-aside, a tiny witty drawing that resets attention | image-gen / GIF | **NEW — build** |
| 8 | LAYER | **Depth toggle** | an aside / expandable for skimmer-vs-deep-reader (M20) | inline HTML | **NEW — build** |

---

## 3. THE PLACEMENT WORKFLOW (the extraction pass that fills Stage 6)

Runs on **locked** writing, one pass, six steps:

- **A · HERO.** From the thesis, ideate 2–3 metaphor concepts → Simi picks → generate. (This is the thumbnail ideation that's currently entirely missing.)
- **B · BEAT SCAN.** Read each section; tag its reader-state + the ONE visual job, if any. Output: a marked-up map. Not every section earns a visual.
- **C · TYPE + MODE ASSIGN.** job → type (§2) → mode + pillar palette (§4).
- **D · PLAN.** Emit a **Visual Plan** table: `location · job · type · mode · concept · producer`. Simi ratifies before anything renders (one approval, not a wall).
- **E · GENERATE.** Dispatch: illustration/interrupt → image-gen with the locked style-prompt; diagram/quote/data/artifact → Infographic Studio render+audit loop (≥95).
- **F · GATE + MANIFEST.** earns-its-place · clarity · brand · anti-slop · every stat has a real source link. Produce a visual manifest alongside the Essay Engine's gate manifest.

**Mode-selection logic (currently manual — this engine makes it a rule):**
- **Pillar → palette** is deterministic (already law): map to the v5 pastels — tech→periwinkle, money/work→butter, culture/proof→baby pink.
- **Content-kind → engine mode:** explainer/story/newsletter body → **hand-drawn**; authority/positioning/stat poster → **sharp**. When genuinely split, ask once.
- **Job → type** per the taxonomy table.
- **Paper texture** (grain/ruled/kraft/legal/blueprint…) → tone of the piece; default `grain` for warmth.

**Placement density rules (craft heuristic, NOT a corpus finding — re-checked 2026-08-20):**
- **Density ∝ claim-implausibility, not section count.** Visuals cluster where a claim is HARDEST to believe,
  not evenly across sections. The beat scan tags each section's *believability*; the least-believable claim
  earns the most visual proof, a calm/obvious stretch earns none. (Ruben screenshots 8× in a row on his most
  unbelievable claim, near-zero on a philosophical section.)
- ⚠ **Provenance, honestly.** This came from an 8-post read of the Ruben corpus and was re-checked against
  all 108. There is no implausibility variable anywhere in that corpus and none is constructible, so the
  rule is UNVERIFIABLE as stated. What IS measurable runs against the value of images generally:
  n_images vs perf_index rho=+0.043 (p=0.66), images per 1,000 words rho=-0.066 (p=0.50), partial on
  length r=-0.071 (p=0.47). His median images per post doubled from 6 in 2025 to 14 in 2026 with no
  measurable engagement return. **Screenshots are a comprehension cost, not a reach lever.** Keep the
  placement rule because clustering proof where disbelief spikes is sound argument design. Never add an
  image to lift a number, and never let image production delay a post.
- **Proof-of-payoff visual.** For the single hardest claim, show the OUTPUT/result itself as the evidence
  ("here's what it produced"), not a decorative illustration. This is the visual trust engine — it answers
  "you don't believe me?" with the artifact. For Simi: show the real result/artifact, sourced or `[VERIFY]`.
- **Caption as its own rhetorical unit.** The caption carries voice, the aside, or the proof the body text
  doesn't — image + caption is one move, not a labelled figure. Write the caption in her voice, never "Fig. 1."

## 4. THE VISUAL BRAND BIBLE (put the style into words — the agnostic source of truth)

**Ground:** warm cream paper `#f5f0e6` (KEEL v5), never flat `#ffffff`. Grain overlay for the hand-made read.
**Ink:** warm near-black `#211f1b` linework.
**Accent:** ONE pastel per visual, pillar-mapped, using the *deeper* variants so it pops on cream — baby pink `#e491b3`, periwinkle `#8b96ef`, butter/ochre. Accent never colors body text.
**The hand:** loose, imperfect, human. Illustrations = pen-and-ink editorial (cross-hatch). Diagrams/cards = rough.js wobble. Nothing vector-crisp, nothing stock, nothing AI-flat.
**Type:** Bricolage Grotesque 800 (display) + Fraunces (serif body/quote cards) for the sharp/editorial register; Shantell Sans + Caveat for the hand-drawn/annotation register. **Quote cards use HER fonts, not a generic marker font** (a deliberate CT differentiator).
**Signature marks:** the website's pink highlight + periwinkle hand-circle carried INTO the visuals (the key object is circled/highlighted in her mark) — ties every visual to the site.
**Do-not:** no orange, no flat white, no stock photos, no italic-in-heading, no monospace labels, no emoji, no drop-shadow soup, no invented numbers (real or `[VERIFY]`), no decoration that teaches nothing.

---

## 5. ORIGINALITY — make it HERS, not Contrarian Thinking's

CT's system = pure black ink + ONE red + a single illustrator's pen. Duplicating that is plagiarism. The seven levers that make it unmistakably Simi (with examples on her real topics):

1. **Pastel-pillar palette, not one red.** Warmer, more modern, self-color-coding by theme. (Biggest differentiator, already chosen.)
2. **A recurring protagonist who reads as her** — curious, a little chaotic, deadlifts, a cockapoo nearby — instead of CT's generic everymen. Serial continuity; her world. *Ex: in "who's getting rich off AI," the calm shovel-seller IS her recurring character.*
3. **US/India dual-lens objects** — a vantage no one else has. Swap generic props for cross-cultural ones where it fits. *Ex: the shovel-stand becomes a chai stall; an auto-rickshaw racing a Tesla.* Occasional, tasteful, ownable.
4. **Mixed-media realism** — CT is pure line; hybridize for new dimension. Ink line + ONE real photographic element collaged in, or ink-over-halftone, or riso texture. *Ex: "the tells" — a hand-drawn lineup of identical figures where exactly ONE is a real photograph (the human among the drawn bots). That single real element IS the point.*
5. **Her marks as signature** (lever from §4) — the pink highlight / periwinkle circle recurring on the key object.
6. **Editorial quote cards in her type** — Bricolage/Fraunces on cream, not marker-on-whiteboard. Higher-taste, and they look like her site.
7. **The marginalia layer** — Caveat handwritten notes annotating a clean diagram = "the smart friend marking it up for you." This is the exact non-intimidating-but-valuable feeling, drawn.

---

## 6. BRAND FIT — non-intimidating + "wow, there's value here"

- **Non-intimidating** comes from the medium: hand-drawn + warm cream + soft pastels read human and approachable, never corporate or clinical.
- **High-value** comes from the content law: every visual **teaches or proves** — a diagram compresses a whole idea, a comparison teaches a distinction, a data point lands a magnitude. The "wow" is *clarity of a real insight delivered warmly*, not polish.
- Encoded as the napkin test (§1): a smart friend explaining it to you across a table. That single test protects both properties at once.

---

## 7. PRODUCTIZATION — the pipeline / what to build

**Architecture:** the Visual Engine is an **orchestration layer**, not a new renderer. It sits at Essay Engine Stage 6 and dispatches to two producers it already (mostly) has:
- **Producer A — image-gen harness** (Higgsfield/nano-banana): hero illustrations + pattern-interrupts, driven by the locked style-prompt.
- **Producer B — Infographic Studio** (HTML→PNG→audit≥95): diagrams, quote cards, data viz, artifact comparisons, unit-grids.

**The build list — status corrected 2026-08-20:**
1. ~~Migrate Infographic Studio tokens to KEEL v5~~ — **DONE.** `brand/tactile.css` is KEEL v5, and the
   register layer that supersedes per-doc palettes is `registers/keel.css`. Coral `#EF9078` retired
   2026-08-20 (Simi: off-brand); oxblood carries the consequence role.
2. ~~Write the Visual Brand Bible into `brand/`~~ — **DONE**, though `brand/visual-brand-bible.md` is
   knowingly stale on periwinkle and must not be edited until that decision lands.
3. **Build the missing types** — partial. Six templates exist as of 2026-08-20 (ghost-bar, bubble-cards,
   ranked-bars, credibility-stack, failure-rail, loop-ring) but live inside
   `scripts/register_compare.py`, NOT in `templates/`, because §17c says they have not earned a
   crossing yet. Hero-illustration and artifact archetypes still owed.
4. **Build the Stage-6 orchestration** — still owed, and it is the real gap. Everything upstream
   (the Visual Ledger triggers) and downstream (registers, modes, gates) exists; nothing reads the
   ledger and emits a Visual Plan.
5. **Newsletter inline-SVG export** — still owed.
6. ~~Register the engine~~ — **DONE 2026-08-20**, index v1.68.

**Also now live and not in the original list:** the scrape intake lane (`intake_scan.py`,
`contact_sheet.py`), the decode schema and its enrichment bank, the measured-palette prober
(`palette_probe.py`), the register + mode system, and `drift_audit.py` — the two-number cohesion check
ported from the Lenny corpus study.

**Result:** one command on a finished piece returns a ratified visual plan and a set of on-brand, human, value-dense visuals — agnostic to topic, consistent every time, unmistakably Simi.

---

---

## 8. THE ESSAY-ENGINE DEPENDENCY MAP (triggers — wired into the Essay Engine 2026-08-11)

Stage 6 cannot invent good visuals from a finished draft alone — the *material* is created earlier and must be captured when it appears. So the Essay Engine now arms a **Visual Ledger** as it runs (a side candidate-list, never in the draft — visuals still ship last). Each stage fires a **· VISUAL:** trigger; Stage 6 consumes the ledger. The dependency graph:

| Essay stage | Trigger (the event) | Captured candidate | Visual type |
|---|---|---|---|
| **0 Seed** | thesis locked | the ONE metaphor the piece is about | **Hero** (armed) |
| **1 Canon** | a coined handle seeded (M15) | that framework | **Framework diagram** |
| **2 Research** | a real, showable stat lands (+ source) | the number made visual | **Data viz** |
| **3 Moat/Sparring** | analogy (M16) + spine (L3) lock; anchor (M5); reframe (M6) | hero LOCKS here; scenes; the object; the lens | **Hero + illustration + artifact + diagram** |
| **4 Architect** | structure set; loop-close (M14) | placement map; the magnitude beat; hero bookends | **placement + unit-grid** |
| **4B Hook** | opening archetype chosen | hero must pay the opening's emotion | **hero constraint** |
| **5 Voice/Humor** | quotable line; heavy/fake-out beat (M21) | the sticky line; the reset slot | **Quote card + pattern-interrupt** |
| **6 Visual** | — | CONSUME ledger + locked draft → Visual Plan → dispatch → gate | all |
| **8 Formats** | — | re-cut hero + visuals for YouTube/carousel/reels | derivatives |

**The load-bearing dependencies:** the HERO depends on Stage 0 (thesis) + Stage 3 (analogy) + Stage 4B (opening) converging. Data viz depends on Stage 2 capturing the stat AND its source. Quote cards + interrupts depend on Stage 5. Miss the capture and Stage 6 is starved. Wired live into `.claude/skills/simi-essay-engine/SKILL.md` (the `· VISUAL:` clauses, the Visual Ledger intro, the rewritten Stage 6, the Stage-6 checkpoint, and the Gate Manifest's VISUAL PLAN line).

---

Sources studied: Contrarian Thinking newsletter thumbnails + Codie quote/diagram/artifact references (`Inbox/Unsorted/reference infographics for newsletters/`); existing engine `Projects/Infographic Studio/`; Essay Engine Stage 6 (reserved) + pipeline visuals-last rule.
