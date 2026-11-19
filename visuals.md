# visuals.md — the communication-intent library

> **What this is.** The analysis layer under every visual Simi makes. Not her brand system (that is
> `brand/visual-brand-bible.md`), not the placement workflow (that is `Visual-Doctrine_v1.md`). This is
> the **exhaustive catalogue of what a visual can do that prose cannot**, each intent mapped to the forms
> that serve it and the reference that proves it.
>
> **Status: ANALYSIS ONLY.** Simi's own versions are deliberately not built yet. Sources first, method
> second, her versions third. Do not skip ahead.
>
> Created 2026-08-18. Living document. Every new reference gets folded in here before it is used.

---

## 0 · The organizing principle (the method to the madness)

Most infographic advice organizes by **form**: here are bar charts, here are timelines, here are venns.
That is backwards, and it is why generated graphics look like decoration. Form is downstream.

The right question is: **what is prose bad at?** That set is finite. Enumerate the failures of language,
and each one names a job a visual can take. Form follows from the job.

**The strip test** (already law in `references/visual-principles.md`): remove the visual. If the point
survives intact, the visual was decoration. Cut it. A visual earns its place only where prose was
genuinely failing.

**The four things prose cannot do**, from which every intent below descends:

1. **Simultaneity.** Prose is serial, one word after another. A reader cannot hold two things side by
   side in a sentence; they can in a glance. Every comparison, contrast, and tradeoff lives here.
2. **Magnitude.** "Four hundred times larger" is a symbol, not a feeling. Numbers in text are read, not
   felt. Only spatial extent makes a quantity land in the body.
3. **Topology.** What contains what, what loops back, what connects to what. Prose has to linearize a
   shape, and the shape is the point.
4. **Recognition.** A drawn artifact ("that's my inbox") triggers self-identification faster than any
   description of it. Prose describes; an image *is*.

Everything below is one of those four, specialized.

---

## 1 · The intent catalogue

Twenty-six intents (25 at creation; **C10 added 2026-08-20** from the Codie decode). Exhaustive by
design: the goal is that no point Simi ever wants to make lacks an entry here. Where the corpus has no
example yet, the row says so and names what to source.

**"Exhaustive by design" is a goal, not a fact, and C10 is the proof.** A whole argument shape — *both
extremes fail* — was missing for two days without anyone noticing, because a missing code is invisible
from inside the catalogue: you simply never reach for the thing you cannot name. The only reliable way to
find the next gap is to decode outside corpora and see what will not fit. Treat every `unmatched` in the
decode file as a live claim that this section is incomplete.

**Legend for Corpus:** ✅ we hold a verified example · ⚠️ partial or adjacent only · ❌ need to source

### Group A — SIMULTANEITY (prose is serial, sight is parallel)

| # | Intent | The prose failure | Forms | Corpus |
|---|---|---|---|---|
| A1 | **Contrast** — two things differ | "Unlike X, Y is..." forces the reader to hold X in memory while reading Y | Side-by-side panels, split frame, before/after | ✅ Codie "Energizing vs Exhausting Clients" (two phone screens); ✅ "Managing Everything vs Creating a System" |
| A2 | **Elimination / negation** — what it is *not* | Negation in prose is weak; readers remember the negated thing | Struck-through pair, crossed-out word, ghosted option | ✅ Kleon "TURN ON ✗ / LOG OFF" |
| A3 | **Reframe / inversion** — you think A, it's actually B | This is deny-replace, which the anti-ai gate BANS as a sentence. Drawn, it survives | Two-panel flip, rotated diagram, same data re-axed | ✅ Kleon struck pairs; ✅ Hardeep two-Mondays (same object, surround changes); ✅ built (door and wall) |
| A4 | **Tradeoff** — you cannot have both | Prose states a tension; it cannot let you *test* it | Frontier curve, 2x2, slider, seesaw | ❌ source: economics explainers, Bartosz Ciechanowski |
| A5 | **Categorization** — where does this fall | Definitional prose is dry and unmemorable | 2x2 matrix, quadrant, venn, concentric rings | ✅ Jun Yuh "LIFE framework" (rings on a quadrant); ✅ Kleon empty-lens venn (K39, `9.27.54`); ✅ built ×2 (`kleon-quadrant`, `kleon-venn` + bone twin); ⚠️ Jessica Hagy venns (to source) |

### Group B — MAGNITUDE (prose states, space makes you feel)

> **THE ISOTYPE LAW (adopted 2026-08-19 from a concurrent session, source verified: Neurath and Arntz).**
> Greater quantity is shown by **MORE pictograms at the SAME size, never by enlarging one**, because the
> eye misjudges area. Doubling a mark's width quadruples its area and the reader reads the wrong number.
> **Consequence:** any escalating-scale device is **banned for a quantity claim** and quantity routes to a
> tally. Escalating scale remains legal for *intensity, effort or stakes*, which are not counts.
> **PARTLY MACHINE-CHECKABLE after all (2026-08-19, see §9c).** Correct that a gate cannot *infer* a
> quantity claim. But it can *enforce a declaration*: a template that sets `data-quantity="true"` must
> then carry a key, a stated rounding, and equal-sized repeated units, all checkable with zero inference.
> The human check stays at step 3.5 (does this make a quantity claim); the machine check picks it up from
> there. Full spec and the compliant device (`isotype-unit-array`) in **§9c ISOTYPE MODE**.

| # | Intent | The prose failure | Forms | Corpus |
|---|---|---|---|---|
| B1 | **Magnitude / scale** — how big, felt | Large numbers are symbols. "3.2 million" registers as "big" and nothing more | Unit grid tiled to scale, nested scale, one-thing-vs-another, **magnitude by absence** | ✅ Tim Urban life-in-weeks grid; ✅ Hardeep unfurnished army; ✅ built; ⚠️ Mona Chalabi (to source) |
| B2 | **Proportion** — share of a whole | Percentages compare poorly across several categories | Part-of-whole grid, waffle, stacked bar, treemap | ⚠️ studio `unit-grid` archetype exists, no reference example |
| B3 | **Distribution** — what's typical, what's an outlier | "Most people..." hides the shape entirely | Histogram, dot plot, beeswarm, jitter | ❌ source: FlowingData, Nathan Yau |
| B4 | **Uncertainty / range** — we don't know exactly | Prose either overclaims or hedges into mush | Error bars, fan chart, range band, shaded cone | ❌ source: FiveThirtyEight-lineage, Financial Times charts |

### Group C — TOPOLOGY (prose must linearize a shape)

| # | Intent | The prose failure | Forms | Corpus |
|---|---|---|---|---|
| C1 | **Sequence / progression** — order matters | Prose gives order but not *pace* or *distance between steps* | Timeline, staircase, numbered path, escalating series | ✅ Kleon "one idea → ∞ ideas" (polygon sides increasing); ✅ studio `tactile-timeline`; ✅ your APAS Gantt |
| C2 | **Process / mechanism** — how it actually works | Prose describes a machine one part at a time; the machine runs all at once | Exploded diagram, flow with feedback loop, cutaway | ✅ Kleon "THE FIVE WHYS" (counted loop with an escape, K33); ⚠️ MarTech figures (workflow); ❌ still to source: Ciechanowski, Nicky Case |
| C3 | **Decision** — what should I do | Nested conditionals in prose are unreadable | Decision tree, yes/no flowchart | ✅ Kleon "IS IT WORTH STEALING? → YES/NO → MOVE ON" |
| C4 | **Structure / hierarchy** — what contains what | Nesting depth is invisible in a paragraph | Tree, nested boxes, org chart, layer stack | ⚠️ MarTech folder-architecture figure |
| C5 | **Network** — who connects to whom | Prose cannot express "everything touches everything" | Node-link, lattice, hub-and-spoke, radial | ✅ "Managing Everything" (radial spray) vs "Creating a System" (lattice) |
| C6 | **Change over time** — trend | A list of yearly values is not a shape | Line, slope graph, sparkline, small multiples | ✅ Kleon annotated arc curve (K26) and object-off-the-curve-end (K40) — both hand, no chart library; ⚠️ FT / Economist charts still worth sourcing for the machine register |
| C7 | **Threshold / tipping point** — the moment it flips, **and the line you set** | Prose says "eventually"; it cannot mark *where*. In its normative reading, prose can state a standard but cannot show a case's position against it | Annotated line, cliff, marked axis crossing, **the open loop**, **the walk-away line** (2026-08-20) | ✅ Hardeep open loop (broken ring, marked gap); ✅ built; ✅ Codie walk-away line (INT-046) |
| C10 | **Non-monotonic optimum** — both extremes fail, the win is interior | Prose can say "too little is bad, too much is bad" but cannot show the peak or where it sits. Stating both failures serially loses the single fact that they are two ends of ONE curve | Rise-and-fall curve with both failure regions annotated, **the unnumbered axis**, three markers with only the winner filled | ✅ Codie overconfidence curve (INT-047) — adopted 2026-08-20 |
| C8 | **Geography / space** — where | Place names are not a mental map | Map, cartogram, floorplan | ❌ probably rare for Simi. Low priority |
| C9 | **Orientation** — where you are in the argument | Long-form loses the reader; prose recaps are boring | Argument spine, chapter map, progress rail | ✅ Kleon circled-numeral chapter marker (K15) and drawn-headline-over-typeset-body (K42); ⚠️ Tim Urban does this; not yet extracted |
| C11 | **Anatomy of an artifact** — here is how this thing is built | Describing the parts of a made thing makes the reader hold object and explanation apart | The specimen whole and unaltered, square brackets down the margin, each labelled with that section's JOB not its content; clean first, annotated second | ✅ decoded Lenny's INT-011 + INT-009; ⛔ no template yet. **Adopted 2026-08-20 (was P2).** |

### Group D — RECOGNITION (an image *is*, prose only describes)

| # | Intent | The prose failure | Forms | Corpus |
|---|---|---|---|---|
| D1 | **Relatability / "that's me"** — self-identification | Describing a familiar experience is slower than showing its artifact | Artifact comparison: phone screens, DMs, receipts, calendars, inbox; **one artifact standing for a whole ritual** | ✅ Codie "Energizing vs Exhausting Clients"; ✅ Hardeep sheet cake (no person in frame); ✅ built |
| D2 | **Analogy / metaphor** — unfamiliar is like familiar | Abstractions stay abstract; a stated metaphor is still words | Conceptual scene, one metaphor per frame | ✅ Contrarian Thinking hero illustrations (fully decoded in `Simi_Thumbnail-Imagery-System_v1.md`) |
| D3 | **Proof / evidence** — I'm not making this up | A claim about a result is not the result | Screenshot the artifact itself, receipts, raw output, **the provenance tree** | ✅ Ruben Hassid (proof-of-payoff law); ✅ Hardeep provenance tree; ✅ built; ⚠️ MarTech proof figures |
| D4 | **Stance / the sticky line** — the claim itself, screenshot-ready | A great line buried in a paragraph never travels | Quote card, pull card | ✅ Codie quote card; ✅ Kleon lettering cards; ✅ your Amplifier quote card |
| D5 | **Enumeration** — here are the N things | A prose list is skimmed, not retained | Numbered card, checklist, inventory | ✅ Kleon "YOU WILL NEED: ☐ curiosity ☐ kindness..."; ✅ studio `tactile-numbered` |
| D6 | **Definition by example** — what this actually looks like | Definitions are circular without an instance | Specimen grid, contact sheet, before/after gallery | ✅ Ruben cover contact sheet; ✅ Kleon situation-first swap table (K46 — WHEN / INSTEAD OF / TRY, in quoted speech) |
| D7 | **Pattern interrupt** — reset attention, no information job | Sustained density exhausts; prose cannot break its own rhythm | Joke drawing, GIF, marginal doodle, aside | ✅ Kleon 4-panel comics; ⚠️ needs its own rules |
| D8 | **Borrowed authority** — look who already says this | Naming who agrees flattens four sources into one sentence and loses that there are four | Stack of verbatim quotes as native cards, chrome kept (avatar, badge, timestamp), titles doing the arguing, shortest and bluntest last | ✅ decoded Lenny's INT-007; ⛔ no template yet. **Adopted 2026-08-20 (was P1).** |
| D9 | **Peer proof** — people like you already did this | "Our members close deals" is a claim by the author; five of them saying it, names withheld, is not | Redacted screenshots of real messages, identifying spans covered and nothing else touched, reaction counts kept, two-word rail on a leader | ✅ decoded Codie INT-036; ✅ built `templates/peer-proof-stack.html` (a §17c fusion with D8). **Adopted 2026-08-20 (was P4).** |
| D10 | **Artifact signal** — a substantial thing exists here, and this is its shape | "I wrote a long piece about this" is a claim; the piece drawn as an object is evidence of its weight | Document as a physical sheet, curled corner, hard shadow, body deliberately below the legibility floor, only title and byline readable | ✅ decoded Lenny's INT-022; ⛔ no template yet. **Adopted 2026-08-20 (was P3).** |

---

### Group E — INSTRUMENT (prose tells you what to do; an instrument lets you do it)

**Added 2026-08-20, and it is the first new GROUP since the catalogue was written.** The original four are
all modes of comprehension: how a reader comes to understand a thing. An instrument is not a comprehension
mode, which is exactly why the Bible's candidate 26th intent sat unresolved from the Kleon decode onward.
It was never a missing code. It was a missing group.

| Code | Intent | Why prose fails | Forms | Status |
|---|---|---|---|---|
| E1 | **Instrument** — this is not for reading, it is for using | A description of a checklist is not a checklist | Fill-in-the-blank template, checklist with real boxes, scorecard, worksheet, decision sheet, **the refusal instrument** (2026-08-25) | ✅ decoded Kleon KLE-030 + KLE-040; ✅ built `instrument-worksheet` (2026-08-22, this row said "no template yet" until 2026-08-25); ✅ built `refusal-instrument` (APAS agent page v8). **Adopted 2026-08-20.** |

**The test:** can the reader ACT with it? If they can only understand it, it belongs in A–D. It must also be
usable at its destination — printable, screenshottable, fillable. An instrument that cannot be used is a
picture of an instrument.

**Consequence for the gates, and this one bites:** the dead-space check must not fire on an E1 artifact.
Its blanks are the product. Leaving room to write in is not a layout failure, and a gate that closes the
gaps has destroyed the thing.

**D8 and D9 are a PAIR and were ruled on together (2026-08-20).** They are one shape aimed at two
different sources of belief. D8 borrows credibility from people the reader already respects; D9 borrows
it from people the reader has never heard of, and there the ANONYMITY is load-bearing — the redaction is
what proves the material was real enough to need protecting. Choosing wrongly between them is the common
failure: D8 with unknown names reads as filler, and D9 with famous ones throws away the "someone like me"
mechanism that makes it work.

**D9 carries a hard content rule.** It is the one intent whose entire mechanism is that the evidence is
untouched, so a fabricated message does not merely weaken it, it inverts it. `peer-proof-stack.html`
ships with specimen content that claims nothing and says so on the frame.

## 2 · What the four decoded sources actually share

Four creators, four incompatible aesthetics, one identical engine underneath. This is the finding that
makes the library portable: **the aesthetic is the skin, the engine is the same.**

### The five shared laws

1. **One idea per frame.** Every source enforces it. Kleon's cards carry exactly one move. Codie's
   comparisons carry exactly one contrast. Urban's grids carry exactly one magnitude. Where a graphic
   needs two headlines, it is two graphics.
2. **Invariance is the recognition asset.** Ruben Hassid runs ONE locked cover template across 105 posts.
   Contrarian Thinking runs one background and one spot color across every thumbnail. Kleon runs black,
   white, and one hand. **Cover style does not track performance in the Ruben data.** The payoff of
   consistency is that every piece is instantly *theirs* in the feed. Consistency beats per-post novelty.
3. **The medium lowers the guard.** Crude, hand-drawn, imperfect. Urban's stick figures, Kleon's marker,
   CT's pen-and-ink cross-hatch. All three deliberately refuse polish, because polish reads as corporate
   and triggers sales resistance. Being visibly hand-made is a trust move, not an aesthetic one.
4. **Direct labeling, never a legend.** Tufte's law, obeyed by all four. Name the thing on the thing. A
   legend is a decoding task charged to the reader.
5. **The caption is a rhetorical unit, not a label.** From the Ruben decode: image plus caption is one
   move. The caption carries the aside, the voice, or the proof the body text does not. Never "Fig. 1."

### The two axes that separate them

Everything else is position on two axes, which means these are the **only two dials** in the system:

- **HAND ←→ MACHINE.** Kleon at the far hand end (marker, unrevisable). Codie mid (hand-lettered but
  digital). Jun Yuh at the machine end (grotesque caps, thin geometric line, 3D icons). Urban runs
  **both**, and that is the important finding: Wait But Why has two modes, a clean structured data-grid
  and a crude hand-drawn comic, and picks per job. Two modes is not inconsistency if the rule for
  choosing is fixed.
- **TYPE-AS-IMAGE ←→ IMAGE-AS-IMAGE.** Kleon's lettering cards are pure type doing the drawing's job.
  CT's hero illustrations are pure image with no text at all. The middle is the diagram, where labeled
  type sits inside a drawn structure.

Plot any reference on those two axes and you have described it. Plot Simi's locked system and you get
her allowed zone. That is the whole map.

### Where Simi's locked system sits

KEEL v5 puts her at **mid-machine on axis one** (Bricolage 800 and Fraunces are typeset, not drawn, with
handwriting demoted to annotation) and **middle on axis two** (labeled type inside drawn structure).

**Consequence, stated plainly:** Kleon's surface is unavailable to her. His entire style is handwriting
as the type, which is the far hand end of axis one. Copying it breaks the face she just locked. What
transfers from Kleon is his **grammar**, not his hand: the struck pair, the progression series, the
checklist, the decision flowchart, direct labeling, one move per card. Those are axis-independent.

The same test applies to every future reference. Ask which axis position it occupies, then take only
what survives translation to hers.

---

## 3 · Per-source decode status

| Source | Held | Decoded | Where the decode lives |
|---|---|---|---|
| Contrarian Thinking / Codie Sanchez | 3 images | ✅ Full | `Personal Website/03_DESIGN-REFERENCE/Simi_Thumbnail-Imagery-System_v1.md` |
| Tim Urban | 5 figures | ✅ Full | `Craft Studies/Tim Urban/Reference_Tim-Urban-Graphics-System_v1.md` |
| Ruben Hassid | Contact sheet + 3 docs | ✅ Covers + density | `Craft Studies/Ruben Hasid/` |
| **Austin Kleon** | **53 files, 52 images** | ✅ **Full — 52/52 decoded, 50 devices, 5 laws** | `Craft Studies/Austin Kleon/DEVICE-CATALOGUE.md` (readable) · `Infographic-Bible_Kleon-Extraction_v1.json` → `device_shelf` (source of truth) |
| Jun Yuh | 5 images | ❌ | — |
| Charlie Hills | 1 system ref | ⚠️ Partial | `Infographic Studio/references/` |
| MarTech / Claude Code | 7 figures | ⚠️ Partial | `Infographic Studio/references/` |
| Data viz (own APAS Gantt) | 1 | ❌ | — |
| **Hardeep Anand (THE STEERSMAN)** | **89 figures, 20 pages** | ✅ **Full** | `Craft Studies/Hardeep Anand/Reference_Hardeep-Figure-System_v1.md` |
| **Simi's own prior work** | **100 PNGs + Amplifier set** | ❌ **Never audited against the intents** | `Infographic Studio/outputs/`, `03_DESIGN-REFERENCE/` |

---

## 4 · The gaps, ranked

Sourcing targets for the intents with ❌, chosen to fill the most cells per source:

1. **Bartosz Ciechanowski** — C2 mechanism, A4 tradeoff. The best explanatory diagrams working today.
2. **Mona Chalabi** — B1 magnitude, B3 distribution, hand-drawn over accurate underlying data. Her method
   (build the chart in Sheets for accuracy, align the hand-drawn layer over it) maps exactly onto the
   studio's HTML-then-texture pipeline.
3. **Jessica Hagy, Indexed** — A5 categorization, A1 contrast. Twenty years of one-idea venns.
4. **Financial Times / Economist chart desks** — B4 uncertainty, C6 trend, C7 threshold. The machine end.
5. **Julia Evans, Wizard Zines** — C2 mechanism, D5 enumeration, in a technical register with a hand.
6. **Nicky Case** — C2 mechanism, C5 network, as explorable systems.

**Filled 2026-08-19 by the Hardeep decode** (`Craft Studies/Hardeep Anand/`): C7 threshold (the open loop),
D3 proof (the provenance tree), D1 relatability (the sheet cake, an object standing for a ritual), B1
magnitude (the unfurnished army, magnitude by absence). Still open after that pass: B3, B4, C4, C6, C8, C9, D6, D7.

**Filled 2026-08-20 by closing the Kleon decode** (VE14, 52/52 images): C2 mechanism (the counted loop
with an escape), C6 trend (the annotated arc curve and the object off the curve end, both hand-drawn with
no chart library), C9 orientation (the circled-numeral chapter marker, and the drawn headline over typeset
body), D6 definition by example (the situation-first swap table). D7 already held Kleon examples.
**Still open: A4, B3, B4, C4, C8** — and this corpus will never supply them. Kleon does not make
distribution, uncertainty, tradeoff or map arguments. Source 1, 2, 4 and 6 in the list above.

---

## 5 · Open questions to resolve before building Simi's versions

1. **Two modes or one?** Urban proves two modes can coexist if the selection rule is fixed. The Visual
   Doctrine already proposes content-kind → mode (explainer → hand-drawn, authority → sharp). Confirm or
   collapse to one.
2. **What is her recurring mark inside a graphic?** The site uses the pink highlight and a periwinkle
   hand-circle. Ruben's starburst proves a recurring mark works as a logo. Decide whether the highlight
   is enough or whether a second mark is needed for illustration-type visuals.
3. **The 100 existing renders have never been audited against this catalogue.** Which intents do they
   already serve, and which archetypes are missing? That audit is cheap and should happen before any new
   template is built.
4. **D7 pattern-interrupt has no rules.** Humor placement is governed for writing (the humor
   pattern-interrupt memory). Its visual equivalent is undefined.

---

---

## 6 · The value law, and where Simi's illustration register landed

Added 2026-08-18 after auditing her own first hero batch (8 images, `hero-sketches/2026-08-11_contrarian-thinking-study/`).

### The law

**An accent must beat the ground on VALUE, not only on hue.** A well-chosen hue at low value contrast
always reads soft. This is the most transferable finding in the whole corpus and it explains a difference
that looks like taste but is measurable.

Contrarian Thinking's red is saturated **and** dark: it beats warm off-white on chroma *and* lightness, two
channels at once. Simi's pastel tier sits within about 15% lightness of cream, so it beats it on neither.
Swapping between pink, periwinkle and butter cannot fix that, because the whole tier shares the value.

The uncomfortable corollary, worth stating plainly: her palette is **specified** as low-arousal. Softness
was the design intent, not a failure. Asking for "bolder" is a request to change the spec.

### Three non-colour levers that do most of the premium work

Found by diffing her batch against the CT reference. None of these are about hue, which means they apply
in every mode and to every future reference:

1. **Value density of the ink.** Spec calls for `#211f1b`; the renders landed at warm mid-grey ~65%. The
   entire contrast engine depends on the ink actually being near-black.
2. **Varied stroke weight.** Heavy confident contour, fine interior hatch. Her batch was uniform weight
   throughout, which is the single clearest tell separating an AI sketch from editorial illustration.
3. **Crop tension.** Subject filling 60 to 70% of frame. A subject stranded in one third beside a dead
   field reads unfinished, not spacious.

### Simi's illustration register (approved 2026-08-18)

**Near-black ink on warm bone. No accent colour in the illustration at all.** Varied stroke weight, tighter
crop, objects over people where possible. Colour lives on the type layer only.

Why no accent rather than a different accent: **CT's entire signature IS the spot colour.** Refusing to
have one is a cleaner escape from imitation than choosing a different hue, which would still be structurally
their system wearing a new coat. This also moves her toward the far end of a third axis the corpus implies
but the two-axis map in §2 does not yet capture: **chromatic ←→ achromatic.**

**Scope: illustrations only.** The three-pastel pillar system, the five tactile templates, the studio tokens
and the live site remain locked and untouched.

### Carried forward from the batch

The amplifier concept ran three times. v1 pushed people through the machine, v2 made it briefcase-versus-
empty-handed, v3 removed people entirely and let two objects carry it. v3 is the strongest frame in the set.
Generalised: **when a metaphor needs a person to explain it, the metaphor is not carrying its own weight yet.**

### New open item

~~The audit has a `contrast` check, but it only tests text legibility to WCAG AA. There is no check for
accent salience against the ground.~~ **BUILT 2026-08-19 (VE2).** `scripts/audit.mjs` now runs
`accent-salience`: every non-text accent surface (highlight fills, accent card fills, hand-drawn mark
strokes) is measured against the canvas ground, soft-failing below **3:1** (WCAG 1.4.11 non-text contrast).
Marks drawn in the ink colour are excluded as structure, not accent. The value law now enforces itself.

---

## 7 · The prompt grammar (the encapsulation)

Validated 2026-08-19 across 4 intents. Every image prompt has the same three slots:

```
PROMPT  =  REGISTER BLOCK  +  INTENT RECIPE  +  SUBJECT  +  CAPTION RECIPE
```

- **REGISTER** (2 written): INK or BONE. The rendering instruction. Ground, ink, weight hierarchy,
  hand-made rules, reduction floor. **Identical on every image.** This is the recognition asset.
  Carries the role contract addendum in §14.
- **INTENT RECIPE** (25 to write, 4 done): from the catalogue in §1. The *composition logic*. What is in
  the frame, what carries the solid mass, where the annotation goes.
- **SUBJECT**: the one thing this piece is about.
- **CAPTION RECIPE** (added 2026-08-19, one block, §15): the words under the frame. Fixed like the
  register, not written fresh per piece.

25 intents × 2 registers = 50 outputs from **27 written blocks**, not 50 prompts. A third register later
yields 75 for the cost of one block. **Variety lives in the recipe, consistency lives in the register**, so
they stop competing. This is the answer to "more variety without losing the face."

Producer B has the same grammar: the **HTML template is the intent recipe**, the **CSS token set is the
register**.

### The three laws proven in testing

1. **VALUE LAW** (§6). An accent must beat the ground on value, not only hue.
2. **WEIGHT HIERARCHY FOLLOWS THE ARGUMENT.** The heaviest, densest ink belongs on the element the point
   is *about*, not the element that is most satisfying to render. First fusion test failed on this: the
   gramophone was drawn heavier than the sound it was amplifying, inverting the argument. This is the
   illustration-layer form of "the graphic is the argument."
3. **IMPERFECTION IS DETAIL REMOVED, AND REDUCTION HAS A FLOOR.** Machine-made reads as *complete*, not as
   clean. A person drawing fast leaves things out. So simplify. **But stop one step before the metaphor
   breaks.** BONE v3 crossed the floor: the sound mass collapsed into an unreadable blob. INK v3 landed on
   it. Rule: reduce until one more removal would cost legibility.

---

## 8 · The register blocks (reusable verbatim)

### REGISTER: INK  — bone-white on black. Hero covers, scroll-stop.

> A quick loose doodle drawn fast BY HAND with a white paint marker and a white brush pen on solid black
> paper. Whole background flat solid near-black, edge to edge, slight speckled grain. All marks are chunky
> bone-white brush strokes. Entirely monochrome, bone-white on black, absolutely no colour anywhere.
> Objects only, no people.
>
> HAND-MADE AND IMPERFECT: simple and reduced, only essential marks. Wobbly uneven strokes varying in
> thickness. Nothing straight, no ruler, no perfect circles. Slightly lopsided. Dry-brush skips where the
> marker ran dry. NOT detailed, NOT intricate, NOT engraved, NOT smooth, NOT polished. BUT every object
> must stay clearly readable and recognisable, never an abstract blob.
>
> WEIGHT HIERARCHY: [the subject element] is the brightest boldest thing, a SOLID BONE-WHITE PAINT MASS
> blazing out of the black. [the supporting element] is only a handful of thin scratchy white contour
> lines, no fill, receding into the black.
>
> ANNOTATION: any hand-drawn annotation mark is **bone-white, never black**, drawn bolder and thicker than
> the artwork, with a chunky hand-drawn arrowhead.
>
> No text, no lettering, no words, no numbers.

### REGISTER: BONE — black on warm bone. In-body illustration.

Same block, inverted: Pentel pocket brush pen and Sharpie on warm off-white sketchbook paper, photocopied
zine grit, solid black brush-marker mass on the subject, thin scratchy contour on the support, annotation
in the same black ink drawn heavier than the artwork.

**Mode selection:** INK for hero covers (a full-black tile is a scroll-stop in a feed of white newsletter
cards). BONE for in-body illustration that must not shout over the prose.

**Tool keywords matter more than vibe words.** Naming Kleon's actual documented kit (Pentel pocket brush
pen, Sharpie, paint marker) produced the hand-made read. Naming a feeling ("New Yorker quality", "wood
engraving") produced polish, which is the opposite of what the §2 law asks for. Prefer instruments.

---

## 9 · Proven intent recipes

Four validated 2026-08-19. Renders at `hero-sketches/2026-08-19_intent-transfer-test/`.

| Intent | Recipe | Verdict |
|---|---|---|
| **B1 Magnitude** | A rough uneven grid of many small hand-drawn units filling the frame, each visibly different from its neighbours. ONE unit filled as a solid mass, a loose wobbly circle drawn around it, a bold arrow pointing at it from the margin. Everything else thin and faint. | **Strongest.** Urban's unit grid + Kleon's hand + Urban's annotation, all three sources fused in one frame |
| **C1 Sequence** | The same object repeated left to right, growing AND gaining ink weight at each step. Far left: faintest thinnest outline. Far right: enormous solid mass with speed lines. A bold arrow runs beneath, tail left, head right. | Weight gradient is rendered, not just scaled |
| **A1 Contrast** | Frame split by one wobbly hand-drawn vertical. One half: busy tangled thin scratchy line, cluttered, precarious. Other half: one small calm solid mass with generous empty ground. | Most restrained, most premium |
| **D2 Metaphor** | One everyday object as the machine, drawn thin. Tiny but clearly visible input at one end, enormous solid mass output at the other. Arrow tail at the input, arrowhead at the output. | The size contrast is the whole image |

### D7 · PATTERN INTERRUPT — the recipe (written 2026-08-22)

The Bible has carried "⚠️ needs its own rules" against D7 since the catalogue was written. These are them.

**D7 is the only intent whose PRODUCER is not decided by the intent.** Everywhere else
`producer = f(text_bearing)` resolves cleanly because the intent implies the text. Here it does not:
a wordless marginal doodle is Producer A, and a captioned two-panel comic is Producer B, and both are
D7. The decoded evidence is mostly the second kind — Kleon's four-panel comics and Charlie Hills'
two-panel stick figures both carry speech. **Ask "does the joke need words" first, and route on the
answer.** Image-gen must never be handed the caption.

#### When it fires — inherited, not invented

Placement is not a visual decision. It obeys the same law as the verbal pattern interrupt in the humor
engine: **audit the whole piece, then drop a beat wherever it has gone ranty, complaining or
too-heavy — and never over a sincere line.** Woven, not sprinkled. A D7 dropped next to the piece's
one moment of real feeling does not reset attention, it cheapens the feeling.

One more placement rule specific to the visual: **never two frames apart.** A D7 immediately after
another visual reads as a gallery, not a break.

#### The recipe — Producer A (wordless)

> REGISTER BLOCK + the following + SUBJECT + CAPTION RECIPE
>
> One everyday object or figure, drawn in the loosest hand the surface allows, doing something
> slightly and obviously wrong. The composition is deliberately OFF the grid the rest of the piece
> uses: tilted, or too small in too much empty ground, or crowded into one corner. No arrow, no
> label, no annotation of any kind. Nothing in the frame explains itself.

**The reduction is harder here than anywhere.** Every other intent reduces until one more removal
would cost legibility. This one reduces until one more removal would cost the JOKE, which usually
means stopping earlier. A pattern interrupt with three ideas in it is a diagram.

#### The recipe — Producer B (captioned)

Build it, do not generate it. Two or four panels, identical framing in each so only the content
changes, achromatic, and the caption set in the voice face beneath rather than inside the frame.
The comic templates are the chassis: `templates/kleon-*.html` and `handdrawn-*.html`.

#### Provenance, per §17c

A **fusion**, two sources. **Charlie Hills INT-001** brings the volume asymmetry — the same scene twice
where one side is enormous and illegible and the other is two words, so the ratio is the joke and
neither panel has to say which is better. **Codie INT-044** brings the formality inversion — a
self-deprecating line set as museum signage, framed and spotlit, where the ceremony of the frame is
what makes the line land. Both are jokes carried by RENDERING rather than by wording, which is what
makes them usable in a visual system at all; neither alone gives both the structure and the tone.

Explicitly not adopted: Codie INT-045, a meme template carrying a real person's likeness. The format
is free, that image is not.

#### Failure modes

- **It smuggles in an information job.** If a reader could learn something from it, it is not a D7.
  Move it to the intent it actually serves.
- **It is polished.** §17a bites hardest here. A clean vector joke reads as a stock illustration.
- **It is funny but not hers.** Route the caption through `anti-ai-language-gate` like any other copy.
  Template copy propagates.
- **It lands on a sincere beat.** The one placement error that costs more than it buys.

### Recipe-writing rules learned

- **State arrow direction explicitly**, tail and head, or the model reverses cause and effect.
- **"Tiny" becomes invisible.** Say "tiny BUT CLEARLY VISIBLE" or the contrast anchor disappears.
- **Say "never an abstract blob"** or reduction overshoots the legibility floor.
- **Pin the annotation colour to the register**, or an inverted mark appears on an inverted ground (D2
  came back with a black arrow on white inside an INK-mode image).
- **Say every rule element wobbles**, including dividers and axes, or straight lines come back machine-cut.

---

## 9b · Devices for the TEXT-ONLY intents (VE13, 2026-08-19)

D4 (stance) and D5 (enumeration) are the two intents most at risk of failing the §0 **strip test**,
because they are typography rather than visualisation. A highlight on one word is not a device.
Six variants built, each on a **genuinely different** device so a carousel never repeats itself.

### List family (D5)

| Template | Device | When to use |
|---|---|---|
| `list-a-escalating` | The ordinal is replaced by a mark that **grows and fills** down the list. Type weight escalates too, so the point is carried twice | Items differ in **severity**. Fixes "1 2 3 maps to nothing" |
| `list-b-spine` | One continuous hand-drawn **spine with nodes** turns parallel rows into a chain. Last node solid, arrow past it | Points **compound**. Do NOT use when they are independent |
| `list-c-tally` | Each row is a row of **unit marks**; the count is the content. D5 fused with B1 magnitude | Each item has a **real count**. Marks must be true or this is a fabricated chart |

### Quote family (D4)

| Template | Device | When to use |
|---|---|---|
| `quote-a-struck` | The wrong word is **struck in place**, the right one stands beside it. A2 negation inside a quote | The quote **is a correction**. Lets deny-replace survive the anti-ai ban, drawn |
| `quote-b-artifact` | The quote is written on a **torn scrap, taped down**. Borrows D1 relatability | The ground feels inert. An object on the page beats type floating on paper |
| `quote-c-counter` | **Two voices**: typeset received wisdom, handwritten rebuttal, arrow from note up to claim | The point is a **disagreement**. The marginalia is the payload, not a caption |

### Rules learned building these

- **A strike is not an X.** An X reads "wrong"; a strike reads "replaced". Pick by which you mean.
- **Arrow direction is the argument.** In `quote-c` the arrow runs from the rebuttal UP to the claim.
  Reversed, it reads as the claim explaining the note.
- **Knock out the ground behind a node** sitting on a line, or the line shows through it.
- **Never fill a shape in SVG that sits over text.** `.tz-svg` is z-index 5, above `.tz-layer` at 2.
  Fill belongs in CSS, stroke belongs in SVG. Inserting as `firstChild` does NOT help — it only orders
  within the SVG. This was already documented in `kleon-marks.js` and walked into anyway; `quote-b` v01
  rendered as a blank taped rectangle covering the entire quote.
- **Vary each unit mark.** A machine-regular row of ticks reads as a progress bar, which is a
  different and dishonest claim.

---

## 9c · ISOTYPE MODE — a triggered discipline, not a rule you remember

Added 2026-08-19. Study: `Reference Library/Craft Studies/ISOTYPE/README.md` (7 rules, verified from
published sources). Upstream of Tim Urban, and inside the Kleon lineage — Kleon wrote about Neurath in
2008 via Ellen Lupton's *Reading Isotype*.

**ISOTYPE is not a new intent and not a style. It is a MODE that fires on a condition and constrains the
device choice.** That is why it lives in the orchestrator at step 3.5, not in a rulebook nobody re-reads.

### THE TRIGGER

> **Does this visual make a QUANTITY claim — a count, a share, or a measured value?**

Yes → ISOTYPE MODE. No → normal device selection.

Note the trigger is about the CLAIM, not the intent code. A D2 metaphor that happens to encode a real
number still fires it. Group B (B1–B4) fires it almost always.

### WHAT IT CONSTRAINS WHEN ACTIVE

| # | Constraint | Why |
|---|---|---|
| 1 | **Repeat, never scale.** More units at the same size | The eye misjudges area. Doubling a mark's width quadruples its area, so the reader reads the wrong number |
| 2 | **A KEY is mandatory**: "one ▪ = N" | Forces the unit value to be stated. This is a **grounding win**: you cannot draw the graphic without knowing the number |
| 3 | **State the rounding** | ISOTYPE always did. An unstated rounding is a quiet overclaim |
| 4 | **Flat. Side-on. No perspective** | Perspective makes identical objects different sizes by distance, so they can no longer be counted |
| 5 | **Colour is categorical, never quantitative** | Colour marks *which kind*. The COUNT carries *how many* |
| 6 | **The scale must not lie. Never truncate the domain** | Constraints 1–5 all govern the MARK. This one governs the GROUND it is placed on, which is the one way a figure lies while every printed number on it stays true |

**Constraint 6 in full (added 2026-08-20).** The domain is set by the data's real range, never by its
observed extremes. **Taking `min` and `max` as the bounds *is* the truncation.** If values cannot go below
zero, the floor is zero, even when nothing plotted is near it.

The arithmetic, verified rather than quoted: across a fixed 760px plot, an 8-point gap is **61px on a
0–100 domain and 152px on a 40–80 domain.** Same data, same pixels, two and a half times the apparent
distance. Ratios *between* rows survive the zoom, so nothing looks wrong internally; what silently
inflates is each gap against the frame, which is exactly how a reader judges whether a gap is large.

This matters most for any device where **the gap is the claim** (`gap-rows`), and it applies to every
scaled-position device. It does not apply to `isotype-unit-array`, which has no axis to truncate — that
immunity is a point in favour of the unit array whenever the choice is open.

Four cases, exhaustive by sign, with `lo` and `hi` the smallest and largest values:
`lo >= 0` anchors floor 0 · `hi <= 0` anchors ceiling 0 · `lo < 0 < hi` brackets both and zero gets a
line at its scaled position · **all values zero** is the case a sign rule drops, so take a finite span
(0 to 1 in the data's unit) or the position formula divides by zero.

### DEVICE ROUTING UNDER THE MODE

| Device | Under ISOTYPE MODE |
|---|---|
| `isotype-unit-array` | **The compliant device.** Use this. No axis, so constraint 6 cannot be broken |
| `list-c-tally` | Compliant. Repeat at fixed size |
| `gap-rows` | Compliant, and the device constraint 6 was written for. Marks never scale, position carries the value, hollow-to-filled is categorical. **Must declare its domain** |
| `list-a-escalating` | **BANNED.** Its mark grows. Legal only for *severity, intensity, effort or stakes* — qualitative rank, never a count |

### IT IS MACHINE-CHECKABLE, IF THE TEMPLATE DECLARES ITSELF

A gate cannot *infer* that a figure is making a quantity claim. It can absolutely *enforce a declaration*.
`isotype-unit-array` therefore declares on its canvas:

```html
data-quantity="true"
data-unit-value="one square = 4 hours"
data-rounding="rounded to the nearest 4 hours"
```

A scaled-position device declares its GROUND as well, which is what makes constraint 6 checkable
(`gap-rows` carries all three):

```html
data-domain-floor="0"
data-domain-ceil="100"
data-domain-basis="the index runs 0 to 100 by definition, so the floor is 0 and not the smallest value shown"
```

Checks a gate can then run with no inference at all:
- `data-quantity="true"` and **no key element present** → hard fail
- `data-quantity="true"` and **no `data-rounding`** → soft fail
- `data-quantity="true"` and **repeated units differ in size** → hard fail (the scaled-quantity error)
- `data-quantity="true"` on a template whose device is on the banned list → hard fail
- **`data-domain-floor` present and greater than the smallest plotted value → hard fail** (the truncation error)
- **a scaled-position device with no `data-domain-basis` → soft fail.** The basis is prose stating *why*
  that floor is the real one. Requiring it is what stops a floor being chosen to flatter the gap, the same
  way requiring the key is what stops a magnitude being drawn without knowing the number.

**The honesty payoff:** the mode makes it *impossible to draw a magnitude without stating the number and
its rounding.* That is the never-fabricate law enforced by the drawing itself rather than by a copy pass.

### THE TRANSFORMER

Marie Neurath held the named role of **transformer**: analyse, select, order, then make visual. Between
a data scientist and an information designer, and treated as the intellectual core of the work rather
than the drawing.

**That is exactly what §11 specifies.** The orchestrator IS a transformer, and the function has had a
name since 1936. Worth using, because it keeps the emphasis where the value is: deciding *what deserves
to be a picture, and in what form*.

---

## 10 · Producer routing (a grounding rule, not a taste rule)

**Image generation may NEVER render text or numbers.** An image model will invent a label, an axis or a
statistic, and a wrong number inside a picture never gets proofread. This is the hardest place for the
never-fabricate law to fail. Hence the closing clause on every prompt above.

| Payload is... | Producer | Intents |
|---|---|---|
| A **concept** | **A** — image-gen, INK/BONE | D2 metaphor, D1 relatability, D7 pattern-interrupt, A1/A3 contrast + reframe, B1 magnitude-as-scene, C1 sequence-as-scene |
| **Text or numbers** | **B** — HTML studio, render + audit ≥95 | D4 quote cards, D5 enumeration, A5 categorization, C3 decision, C4 structure, C5 network, and **every** data intent (B2, B3, B4, C6, C7) |

**This resolves the Kleon question.** His work splits exactly along that line. His *illustration* technique
(solid masses, inversion, brush texture) is Producer A and is now validated. His *diagram* types (the 2x2
with axis labels, the flowchart, the checklist, the struck-through pair, the node map) are all
**text-bearing**, so they belong in Producer B as HTML templates on a black ground. The studio already has
**rough.js committed**, so the wobble can be real rather than hallucinated, and the words are typed rather
than invented.

---

## 11 · The orchestrator loop

1. Ingest the **locked** draft (never a draft still moving).
2. **Beat scan** each section: reader-state + **believability**. Ruben's density law: visuals cluster where
   a claim is hardest to swallow, not evenly across sections.
3. **Assign intent** from the §1 catalogue. Not every section earns a visual.
3.5 **MODE CHECK — does this visual make a QUANTITY claim?** (a count, a share, a measured value)
   If yes, **ISOTYPE MODE fires** and constrains everything downstream. See §9c. This is a gate on the
   JOB, asked before the device is chosen, because by step 7 the wrong device is already drawn.
4. **Route** to producer by §10.
5. **Pick register** by §8.
6. Emit one **Visual Plan** table (`location · intent · register · producer · concept`) for a **single**
   ratification, not a wall of choices.
7. **Dispatch.** Producer A composes register + recipe + subject. Producer B renders and audits ≥95.
8. **Gate + manifest.** Strip test, weight hierarchy, legibility floor, brand, every stat sourced or `[VERIFY]`.

---

## 12 · State, honestly

**Validated:** 2 registers · 3 laws · the three-slot grammar (proven by writing one register block and four
recipes and getting four coherent images) · **9 of 25 intents have a working producer.**

| Intent | Producer | Artefact |
|---|---|---|
| D2 metaphor · C1 sequence · A1 contrast · B1 magnitude | A (image-gen) | `hero-sketches/2026-08-19_intent-transfer-test/` |
| A5 categorization | B (HTML) | `templates/kleon-quadrant.html` |
| A2 elimination / A3 reframe | B | `templates/kleon-struck-pair.html` |
| D5 enumeration | B | `templates/kleon-checklist.html` |
| C3 decision | B | `templates/kleon-flowchart.html` |
| C5 network | B | `templates/kleon-node-map.html` |

The five Producer B templates (built 2026-08-19, all passing audit with zero fails) prove the §10 routing
rule works in practice: Kleon's diagram types are text-bearing, so the words are **typed** and only the
**strokes** are hand-drawn, via `assets/js/kleon-marks.js` over rough.js. His hand, Simi's type, no
hallucinated labels. See `templates/KLEON-TEMPLATES.md`.

**Not built:** 16 remaining intent recipes (a writing job now, not a design job) · the orchestrator itself · Producer B's `tactile-*` templates still on the old cream/pastel register.

**The fork — PARTIALLY RESOLVED 2026-08-19 (VE1).**

**DECIDED: two registers, not one.** The reframe that settled it: the question was never "one ground or
two," it was **what the invariant IS**. Kleon and Ruben Hassid make the *ground* invariant. Tim Urban runs
two grounds and stays instantly recognizable because his invariant is the **hand**. Simi already owns an
invariant that survives both grounds:

> **THE INVARIANT = type + hand + mark.** Bricolage Grotesque 800 · Editorial Today (body; superseded Fraunces 2026-08-25) · the hand-drawn stroke
> (rough.js, `kleon-marks.js`) · the highlight mark. **The ground is NOT the invariant.**

Two grounds only cost recognition if the ground *was* the signature. It is not.

**STILL OPEN: the activation rule.** Which register fires on which surface is deliberately deferred.
The working hypothesis is surface-derived (dark for anything landing in someone else's feed; cream for
anything landing inside Simi's own page), but it is **not locked**, and it must not be improvised
per-post. The failure mode of two registers is not having two looks, it is choosing between them by feel.

**BLOCKING THE RULE: the cream register needs rebuilding first.** Simi's call, and the measurements agree.
The current `tactile-*` register runs pigments that cannot perform on cream: periwinkle at 1.75:1, butter
at 1.13:1 (§13). Its accent tier has to be rebuilt with genuinely high-value pigments before it can be a
credible half of a two-register system. **A selection rule between a working register and a broken one is
not a decision, it is a default.** See task VE1b.

**Unblocked by this decision:** anything on the DARK register can proceed now (VE5, VE7, the `kleon-*`
line). Anything depending on cream (VE4) waits on VE1b.

**Reproducibility note.** Every model pin to `nano_banana_2` was silently overridden to `nano_banana_flash`
across all three runs. So the entire v1→v3 gain is **prompt, not model**, which means the register
reproduces without a premium model. Do not attribute the quality to the model.

---

## 13 · The ground-flip law, and the craft rules under it

Added 2026-08-19 after Simi asked for a pop of colour and more playfulness in the Producer B templates.

### THE GROUND-FLIP LAW (supersedes the "no accent" reading of §6)

**Value contrast inverts with the ground. The same pigment can be invisible or near-maximal depending
only on what it sits on.** Measured, not estimated:

| Accent | on cream `#f5f0e6` | on charcoal `#292826` | gain |
|---|---|---|---|
| baby pink `#f6bcd2` | 1.42:1 | **9.15:1** | 6.5× |
| butter `#f6e3a2` | 1.13:1 | **11.52:1** | 10.2× |
| periwinkle `#aab4f6` | 1.75:1 | **7.41:1** | 4.2× |
| pink-deep `#e491b3` | 2.05:1 | 6.31:1 | 3.1× |
| oxblood `#7c1d1a` | 9.03:1 | **1.44:1** | 0.2× |
| *(bone `#f2f1ec` reference)* | — | 13.02:1 | — |

**What this corrects.** §6 concluded "no accent" from a batch rendered on CREAM. That conclusion was
right for that ground and wrong as a general rule. Simi's pastels were never weak pigments; they were
weak *on cream*. Butter on charcoal reaches 11.52:1, within striking distance of pure bone at 13.02:1.

**Consequences:**
1. The **INK register can carry the full locked pastel palette at strength.** Pop, warmth and playfulness
   without touching the red guardrail.
2. **Dark reds are the worst option on this ground** (oxblood 1.44:1). If red is ever wanted here it has to
   be a bright red, which is exactly the hue the bible bans as Ruben's/CT's.
3. **Never carry an accent decision across a ground change** without re-measuring. Run the numbers.

### THE HAND GOES ON THE CLAIM (added 2026-08-20)

**The script face carries an argument. Housekeeping takes the machine face.** Unit, rounding, domain,
source, date and "worked example" are metadata. They belong in muted grotesk at tick size, sitting with
the axis furniture. The hand is reserved for text that makes a point.

Derived from the scraped corpus, Lenny's data-viz shelf (INT-014, INT-029, INT-028). Across all three,
the only hand-drawn elements are an annotation inside the plot and rank numerals in drawn circles; the
date, the axis and the column header are always machine sans. **The unit is never footnoted there at
all** — it is absorbed into the value label (`$323B`) or promoted to a column header (`Jobs`). Worth
copying: promoting the unit to a header is stronger than declaring it underneath.

**This rule is mostly descriptive, not new.** A sweep of all 19 templates using `--tz-script` found the
script face already carrying claims everywhere: *"not a list. a slope."*, *"the row you care about is
the short one"*, *"each one costs more than the last"*. Exactly one template had drifted into
housekeeping (`isotype-unit-array`, fixed the same day). So the rule names existing taste and gives it
a test, rather than imposing a new one.

**The test:** read the script line on its own. If it states a fact about the *figure* rather than a
point about the *world*, it is in the wrong face.

Note this does not weaken §17a. Looseness is still spec and the scribble notes stay. This decides *which
sentence* gets the hand, never *whether* the hand appears.

### Five craft rules most overlays miss

Applied in `assets/js/kleon-marks.js` and the v3 templates.

1. **Match stroke weight to the type's stem width.** Bricolage 800 at 58px has roughly an 11px stem; the
   first templates drew marks at 4–5px. A mark thinner than the type it annotates reads as a foreign
   object laid on the design rather than part of it. **This is the single biggest reason hand-drawn
   overlays look bolted on.** Defaults now start at 8 and callers scale to the type beside them.
2. **Vary seed AND roughness per element.** Identical wobble repeated is just a different kind of straight
   line. `roughness` now jitters 1.45–1.95 and `bowing` 1.4–2.1 per mark.
3. **Vary rotation.** Every annotation tilted −2° reads mechanical. Real marks land at −2.6°, +1.4°, +3.2°.
4. **Overshoot on curves.** A ring around a word must extend past cap height further than a box would or it
   optically reads smaller. **But cap padY hard** — an overshoot generous enough to look right will cross
   the line below it. Circle the headword, never the block. (Cost of learning this twice: v01 and v03 both
   cut through the italic subtitle.)

5. **Never put housekeeping in the script face.** See THE HAND GOES ON THE CLAIM above. Cost of
   learning it: the `gap-rows` v04 rounding line, which Simi flagged on sight as reading juvenile.

Plus one placement rule: **an annotation sits NEAR what it annotates.** A leader line crossing the
composition reads as clutter; a short one reads as a margin aside.

### Playfulness without cutesy (the "less masculine" brief)

CT's register is red, heavy, all-caps, symmetrical, angular. Four levers move off it at no cost:
**curve over angle** in the marks · **warm accent** over cool · **asymmetry** over centred symmetry
(rows nudged off a shared baseline) · **scale jump**, very large beside very small, since uniform
mid-sizes read corporate while a deliberate jump reads playful.

### Standing decision

**Red: recommended against, not refused.** The bible's ban holds and the numbers reinforce it on this
ground. Butter and pink deliver the pop while moving *away* from Codie Sanchez rather than toward her,
since the spot colour is her signature. Simi can override; if she does, log it here with the reason.

### Note for implementers

Do NOT draw filled highlighter blocks in SVG. `.tz-svg` is z-index 5, above `.tz-layer` at 2, so an SVG
fill covers the words. Use the CSS classes `.tz-hi` / `.tz-hi--pink` / `.tz-hi--butter`; `tactile.css`
already flips the text to ink on dark grounds so contrast stays legal.

---

## 14 · THE ROLE CONTRACT (approved 2026-08-19)

Decoded from the Hardeep figure system (`Craft Studies/Hardeep Anand/`), tested against nine drawings on
this register, approved on the render, not on the argument.

### The gap it closes

Colour here is **pillar-coded**: pink = culture, periwinkle = tech, butter = money. That is a taxonomy
tag. It says what topic a piece belongs to. It says nothing about what a shape *means inside the frame*.
Without that second layer a body of work can be individually good and still never accumulate, because
the reader learns nothing by looking at the tenth picture that they did not know at the first.

The Hardeep system holds three colours to fixed meanings across 89 figures, and the payoff is stated
plainly there: a reader who only looks at the pictures still absorbs the thesis.

### The three roles

Every frame assigns each element exactly one:

| Role | What it covers | How it is carried |
|---|---|---|
| **The thing described** | the system, the tool, the market, the mechanism, the received wisdom | heaviest contour, drawn most carefully |
| **The living element** | the person, the lived experience, the cost paid, the reader | **loosest hand in the frame**, at a weight that still reads |
| **The insight** | the loop, the turn, the thing the piece is actually claiming | the heaviest single mark, drawn last and over everything |

Three properties inherited from the source, all of which must hold:

1. **Restraint is budgeted.** One or two elements per frame carry a marked role. If everything is marked,
   nothing means anything. The source's measured budget is living-element ÷ described-thing ≈ 0.23.
2. **The assignment never reverses.** Heavy never means "good", loose never means "bad". They mean
   *described* and *alive*.
3. **It widens across topics, never flips.** "The living element" widens from a person to an audience to a
   career without breaking. If a piece needs the roles to swap, the piece is wrong, not the contract.

### FIDELITY carries the role, not colour and not weight alone

**The illustration stays achromatic.** The register approved 2026-08-18 (near-black ink on warm bone, no
accent colour in the illustration, colour on the type layer only) is **unchanged**. The proposal to admit
one accent for the living element was tested and rejected.

> #### THE PAYLOAD EXCEPTION (approved 2026-08-20) — one mark, and it is not a role
>
> **An illustration may carry exactly ONE chromatic mark, on the single object that the adjacent prose
> names.** Everything else in the frame stays achromatic. Adopted from the Codie corpus, where it is the
> most recurrent device in the batch (INT-042, INT-048).
>
> **This is not the rejected proposal.** What was tested and killed above was an accent for the **living
> element** — a persistent ROLE, recurring across the whole figure system, competing with fidelity for the
> job of carrying that role. The payload mark is not a role. It is a **pointer**: once per frame, on a
> literal object, meaning nothing except *this is the noun the sentence is about*. It carries no role, it
> does not recur as a system, and it does not touch the three-role contract above.
>
> **Honesty about its status.** The living-element proposal was rejected **on renders**
> (`outputs/figure-fidelity-test/`). This exception is approved on **argument and on an outside corpus**,
> with no render test of its own. It is the weaker evidential footing of the two and must not be quoted as
> if it were tested. The test that would settle it: one figure rendered three ways — payload mark, no mark,
> and looser-hand fidelity on the same object — read at S1 and at S3 to see whether the mark beats the
> fidelity dial at thumbnail size, which is the only place the pointer earns its cost.
>
> **The pigment is measured, not chosen by feel.** CT's bright red is banned (the bible's Ruben/CT
> guardrail) and §13's table already rules out the obvious substitutes, so the payload pigment is
> ground-dependent:
>
> | Ground | Payload pigment | Measured contrast | Why |
> |---|---|---|---|
> | BONE / cream | **oxblood `#7c1d1a`** | 9.03:1 on cream | The only pigment in the locked set that clears value on this ground, and it is not a bright red |
> | INK / charcoal | **butter `#f6e3a2`** | 11.52:1 on charcoal | Highest-value pastel on this ground; oxblood collapses here to 1.44:1 |
>
> **Rules that bind it:**
> 1. **Exactly one mark per frame.** A second breaks the pointer and the frame becomes a colouring book.
> 2. **It must be SMALL.** In both source instances the mark is under the palette probe's 0.15% area floor
>    and is still the most salient thing in the frame. Salience comes from value, not area (§6). A large
>    payload mark is a different device and is not covered by this exception.
> 3. **It must be a literal object the prose names**, never an abstract region, never a background, never
>    a highlight behind type.
> 4. **`accent-salience` in `audit.mjs` cannot see it** — the probe's area floor will always miss a mark
>    this small. This exception is human-checked at step 3.5 and is NOT machine-enforced. Do not assume a
>    clean audit means the rule was followed.

The tested finding, from `outputs/figure-fidelity-test/`:

- At **1.5 stroke** the living element disappears in context. Not a role, a smudge.
- At **2.2 stroke with the same clean hand** it is visible but reads only as *smaller*. Weight fixes
  visibility and does not carry a role.
- At **2.2 stroke with a visibly looser hand** it is exactly as visible and reads as a different *kind*
  of mark. This is the one that works.

So the dial is **how carefully a thing is drawn**, not how darkly. In practice, three levers together:

- a looser turbulence filter than the structure gets
- the contour left **open** where the line comes back round
- limbs and joints allowed to **overshoot**

### The per-surface fidelity dial

The distinction compresses as the element gets smaller in frame, so the ratio has to rise to survive.
Same principle as `min_glyph_pct` in the intents file, and it is enforced the same way.

| Surface | Element size in frame | Looseness ratio (living ÷ structure displacement) | Status |
|---|---|---|---|
| **S1 inline** | largest, reader committed, 3 to 10s | **1.8** | **tested** (structure 2.3, living 4.2, stroke 2.2 against a 5.0 heavy contour) |
| **S4 video frame** | mid, cannot be re-read | ~2.3 | starting value, untested |
| **S2 hero / cover** | small, under 1s | ~2.4 | starting value, untested |
| **S3 social card** | smallest effective read | ~2.6 | starting value, untested |

**Only S1 is tested.** The other three are starting points, not findings. Do not quote them as validated.
The calibration test is the one that produced S1: render the same figure at the surface's true delivered
pixel size, put it beside the same figure drawn at structure fidelity, and raise the ratio until the two
read as different kinds of mark at a glance. Log the result here and drop the "untested" flag.

### EARNED ELEVATION — a second channel that carries role (added 2026-08-25)

§14 says fidelity carries the role. This is the same law in a different channel, found on a web surface
rather than an illustration, and it generalises further than either of them.

**The device (`earned-elevation`):** pick one visual property, give it to exactly one semantic class, and
give it to nothing else. The property stops being decoration and becomes a predicate. On the APAS agent
page the property is elevation and the class is the product: every artifact showing the software carries a
shadow, and no content card, plate, list row, note or panel carries one. The result is that depth on that
page reads as a sentence, *this is the software and it is real*, which is exactly the claim a page selling
unseen software most needs to make and least deserves to be believed on.

**The general form, which is the transferable part:** a rationed property means something. An unrationed
one means nothing. This is why §14's fidelity dial works, why `payload-mark` works, and why a page that
shadows everything has no way to say anything with a shadow.

**Motion is the same channel and takes the same ration.** On the same page only artifacts reveal, drift
and animate; prose never moves. Two rations, two predicates, one law. Steep, the decoded source, rations
elevation but not motion — extending it was ours, and it is the half that made the page feel like software
rather than a document with pictures in it.

**Three rules it carries:**

1. **One property, one class, no exceptions.** The first exception destroys the predicate, because the
   reader can no longer infer the class from the property. This is not a style preference; it is what
   makes the device legible at all.
2. **Ration the property the reader would otherwise read as "premium".** Shadow, motion, saturation and
   scale all default to meaning "important". Spending them on importance is spending them on nothing.
3. **Say what the property means in the README, not only in the CSS.** A rationed property is invisible as
   a rule and looks like an inconsistency to the next editor, who will "fix" it by adding a shadow to a
   card. The APAS repo README carries this one for exactly that reason.

**Its §19 tier is a MEASURED SWAP, and that is a correction to §19 — see the qualification added there.**

### Addendum to both register blocks (§8)

Append verbatim to INK and to BONE. Does not replace anything in §8.

> ROLE: the thing being described is the most carefully drawn object in the frame, heaviest contour, closed
> shapes, joints that meet. Any living element (a person, a hand, a body) is drawn with a visibly looser
> and faster hand than everything around it: contour left open where the line comes back round, limbs
> overshooting their joints, at a weight that still reads clearly. It must never be the most careful thing
> in the frame. Never add colour to it. The single heaviest mark in the frame belongs to the point the
> piece is making, drawn last, over everything.

Producer B carries the same contract in CSS and SVG: a third filter at the surface's looseness ratio, the
living element in its own group at that filter, structure in the tight filter, and the insight mark heaviest.

---

## 15 · THE CAPTION RECIPE (approved 2026-08-19)

> **⚑ SCOPED DOWN 2026-08-30 by Simi's ruling, not repealed.** This recipe no longer applies to a
> figure **embedded in a piece**. Those carry NO caption and NO source paragraph at all: the prose is
> already on the page, so a caption restates it and the picture stops doing work. Her words: *"the
> visual's intention is to show what the text cannot tell. The visual needs to own the room."*
> Enforced by the hard `figure-copy-ban` check in `audit.mjs`, opt-in via `data-embedded="essay"`.
> Law: `brand/design-rules.md` § THE FIGURE OWNS THE ROOM.
>
> **§15 still stands, unchanged, for a figure that travels ALONE** — an S3 share card, anything
> screenshot out of its piece. There is no prose beside those, so the caption is still the rhetorical
> unit this recipe was measured for. That distinction is the whole ruling: the recipe was derived from
> 89 Hardeep captions on figures that stand by themselves, and it was being applied to figures sitting
> six inches under the sentence they repeat.
>
> **Sourcing is relocated, never dropped.** When a banned caption was carrying a source, the source
> moves to the essay's figure credit line. Grounding does not bend to a layout rule.

The fourth slot in the §7 grammar. One block, fixed like the register, not rewritten per piece.

§2 already names "the caption is a rhetorical unit, not a label" as shared law #5 across all four decoded
sources. It had no generator. This is the generator, measured off 89 shipped captions in the Hardeep corpus.

1. **12 to 16 words.** Two sentences at most. One is often better.
2. **Flat statement, then the turn.** The first sentence states the situation without heat. The second
   lands what it costs or what it means.
3. **Never describe the drawing.** If someone who only saw the picture, and never read the piece, could
   have written the caption, it has failed.
4. **The strip test applies to the caption too.** Delete it. If the figure still makes the same point, the
   caption was a label. Cut it or rewrite it.
5. **The existing gates still run.** No em dash, deny-replace banned, the only-Simi test.
6. **A separate alt-text line, about 35 words**, plain physical description, for a reader who cannot see it.
   Different job, different length. Never reuse the caption as alt text.

Nine worked examples on this register are in `outputs/role-contract-proof/`, word counts printed under each.

**The second-order value, which may be larger than the first.** Captions written to this recipe are
standalone posts. Every one of the nine survives with no image attached. That makes the infographic
pipeline an upstream feeder for short form rather than a terminal output, and it is the cheapest content
multiplier in the studio.

---

## 16 · THE SURFACE TAXONOMY (canon, 2026-08-19)

Machine-readable source of truth: `Reference Library/Craft Studies/Infographic Bible/Infographic-Bible_Surfaces_v1.json`.
Five families, 22 surfaces. `scripts/figqc.mjs` reads that file directly, so the floors are enforced
rather than merely written down. Editing the JSON changes the gate; nothing is hardcoded.

### The principle that makes it manageable

**Classify a surface by its DECIDING READ, not by its canvas.**

A YouTube thumbnail is exported at 1280 wide and decided at roughly 168. A Substack hero is 1200 wide and
decided in an inbox preview strip. The canvas is a decoy. The deciding read sets the size floor, the floor
caps the words, and the words cap everything else. Ask it FIRST. Asked last, the whole build perfects a
version nobody decides from.

```
min_glyph_pct = wanted_glyph_px / deciding_read_px × 100
```

### The five families

| | Family | Deciding read | Wanted glyph | Dwell | Default producer |
|---|---|---|---|---|---|
| **F1** | THUMB-DECIDED | under 250px | 9px | under 1s | A |
| **F2** | GLANCED | 250 to 600px | 11px | 1 to 3s | B |
| **F3** | COMMITTED | 600px and up | 12px | 3 to 30s | B |
| **F4** | MOTION | treat as 390px | 14px `[VERIFY]` | 2 to 6s, no replay | B |
| **F5** | FIXED (print) | n/a, use points | 5.3pt floor | unbounded | B |

Surfaces inherit their family's rules and override where they differ. Twenty-two surfaces, five rules.

### What the derivation confirmed and what it resolved

Two of the four old values were independently corroborated. S1 inline was set at 1.5% and derives at 1.76%.
S2 was set at 6.0% and derives at 6.43% once you notice its own description (OG image, under one second,
competing with everything) describes a **link preview, not an on-page hero**. S2 was always a THUMB surface
wearing a HERO name.

**The 3.5-versus-4.5 argument was a category error, not a disagreement.** A carousel is decided twice: its
cover is judged in a grid at roughly 190px (floor 4.74%, about 9 words) and its interior pages are swiped
at phone width (floor 2.82%, about 14 words). Both numbers were right about different surfaces that one
row had collapsed together. Split the row and the argument dissolves. The **cover** was the one that
needed raising.

### Grounding

Canvas sizes are standard published specs. The wanted-glyph values for F1, F2 and F3 were derived against
a real 89-figure corpus. **F4's is an untested extrapolation and every `deciding_read_px` marked ESTIMATE
is a starting value, not a finding.** Do not quote them as fact. Replacing one takes two minutes: open the
surface on the device you actually use, screenshot it, measure the image width in the screenshot, and write
the real number into the JSON with its provenance changed to `measured`.

### The register is chosen here, not by habit

There is no default register. **The surface names the register.** KEEL and DATUM are peers,
each with a light and a dark variant, and selecting one is step four of the machine, never a reflex.


---

## 17 · THE BORROWING LAW — how a decoded corpus enters the register (approved 2026-08-20)

Every prior section governs what a visual DOES. This one governs where a device is allowed to come from.
It exists because the decode lane now runs continuously, and a lane that ingests other people's work
without a crossing rule quietly turns a register into a tribute act.

Three rules. All three fire on every decoded corpus, not only the one that prompted them.

### 17a · The hand is a signal, not a style

Hand-drawn irregularity is **load-bearing evidence**, not decoration. A wobbling line, an uneven grid, a
mark that is visibly not machine-placed is the visual counterpart of the `anti-ai-language-gate`: it is
the thing that says a person made this, in a period when a clean vector says the opposite.

**Consequence:** looseness may never be traded away for polish as a late-stage cleanup. It is spec, and
`§14`'s per-surface looseness dial is how much of it a surface can carry, not whether it carries any.
When a render comes back too tidy, that is a defect against this rule, not a matter of preference.

Note the asymmetry this creates and accept it: the same irregularity that reads as human on an
illustration reads as sloppy on a data mark. §14 already resolves this by assigning fidelity per role.
The hand goes on the *described* and *living* layers. The *insight* layer stays exact.

### 17b · Select for uniqueness of communication, not for attractiveness

The filter on any device found in a corpus is one question: **does this do a communication job we
currently have no way to do, or do an existing job in a way our current device cannot?**

Not "is it beautiful." Not "does it feel like us." A device that is merely handsome is a skin finding
and belongs in the SKIN layer of the decode, where it stays. A device earns STRATEGY-layer status only
by being executable-unseen AND by naming the job it wins.

Practical test at decode time: write the device, then write which §1 intent it serves and what the
current best producer for that intent fails to do. If the second half cannot be written, it is not a
device, it is a look.

### 17c · Weave, never substitute. Two shelves, permanently separate.

A decoded corpus lives on its **own shelf**, attributed, readable as that creator's variant library.
Simi's register is a **second shelf**. Devices do not migrate between them by default.

- **Shelf one — the variant library.** Per-creator, per-batch, in the decode JSON. Complete and honest,
  including the devices that will never be adopted. Its value is that it can be *read*, so a device that
  looked useless in March is findable in September.
- **Shelf two — the register.** `visuals.md` §1, §9, §9b. Only fused devices live here.

**The crossing gate: a device enters the register only when it has been fused with a device from at
least one other source, OR Simi explicitly rules a solo adopt and the record says so.** One source in,
one device out, with the colours changed, is imitation with a paint job. It is the exact failure the
2026-08-18 register verdict was written to avoid.

This is not a preference. It is what this doc's own render log already shows. In §9, the recipe rated
**Strongest** is B1 magnitude, described there as Urban's unit grid plus Kleon's hand plus Urban's
annotation, three sources fused in one frame. The §9b provenance audit is the same finding from the
other direction: it separates the three devices that are direct single-source extractions from the three
that are synthesis, and the synthesis half is where `spine` came from, which is Simi's own.

**What a solo adopt requires:** a dated line in the log naming the device, the single source, and why
fusion was declined. Never silent.

### 17d · THE CROSSING REGISTER (every device that has entered shelf two)

The audit trail. A device not listed here has not crossed, whatever else a doc says about it.

| Date | Device | Intent | Route + §19 port tier | Sources fused / reason declined |
|---|---|---|---|---|
| 2026-08-20 | `inverted-u-unnumbered` | **C10** | FUSION · port tier: **MEASURED SWAP** (oxblood↔butter) | Codie INT-047 (the rise-and-fall curve, the unnumbered axis, filled-vs-hollow markers) + Urban (the annotation arrow) + our own §9b hairline dashed leader. Three components, two outside sources. |
| 2026-08-20 | `walk-away-line` | **C7** (variant) | FUSION · port tier: **FREE** (fidelity-carried) | Codie INT-046 (two named regions, hollow boundary marker, consequence on a dashed leader) + our own §14 fidelity encoding, which replaces the source's red/green valence entirely. |
| 2026-08-20 | `payload-mark` | register rule, not an intent | **SOLO ADOPT** · port tier: **MEASURED SWAP** (it is colour by definition) | Codie INT-042 + INT-048, single source. **Fusion declined because the device is irreducible** — one small coloured object in an achromatic frame has no separable components to blend with a second source. There is nothing to weave. Differentiation is carried instead by the pigment: oxblood on bone, butter on ink, never CT's bright red. See the payload exception in §14. |
| 2026-08-20 | `kleon-venn` / the empty lens named from outside | **A5** | **SOLO ADOPT** · port tier: **MEASURED SWAP** (the leader is the accent) | Austin Kleon `9.27.54`, single source. Fusion declined: no second source in the corpus holds the move (Jun Yuh's rings sit on a quadrant, the Hagy venns are unsourced) and waiting would have left a live `figqc` text-over-text defect standing. Logged in full at the Log entry below; entered here so this register stays complete. |

| 2026-08-25 | `earned-elevation` | register rule, not an intent | FUSION · port tier: **MEASURED SWAP** (see the §19 qualification it forced) | Steep (elevation given only to floating product artifacts, never to content cards) + our own §14 role contract (a non-colour channel encodes role, not importance) + our own extension of the ration to MOTION, which the source does not do. Proven on the APAS agent page v8. Steep's palette, serif, 24px radius and white canvas were all discarded; nothing but the rationing crossed. |
| 2026-08-25 | `refusal-instrument` | **E1** (variant) | FUSION · port tier: **FREE** (absence and ruled geometry, no pigment) | Kleon KLE-030 + KLE-040 (the fill-in-the-blank form) + Steep (the floating product artifact as the surface it is served on) + our own honest-numbers refusal, which is what supplies the reason the blanks exist. Two outside sources. |

| 2026-08-30 | `punched-block` | **A5** | FUSION · port tier: **MEASURED SWAP** (the block is the accent) | The scraped-library variant "capability matrix / empty-cell finding" (`Infographic-Bible_Intake-Decode_v1.json` -> `variants_proposed`) supplies the finding-as-absence; our own §13 ground-flip rule supplies the gold-inside-an-ink-stroke construction; our own ISOTYPE reading of absence-as-datum supplies the punch. Their version outlines an empty cell. Ours fills the whole column band with the accent and knocks the empty cells OUT of it, so the eye reads a hole rather than a blank, and nothing of the source's grid, palette or chrome survives. |

**Rule refinements this first run forced, both worth keeping:**

1. **Simi's own existing devices count as a fusion partner.** Codie + our §14 encoding is a real fusion,
   because the output is not single-source imitation. What does NOT count is fusion with nothing — taking a
   found device whole and calling the recolour a blend. If the outside device would still be recognisable
   as theirs with the paint changed, it has not fused.
2. **An irreducible device can only ever be a solo adopt.** Some devices have no parts. When a device
   cannot be decomposed, 17c's fusion route is unavailable by construction, and forcing a token second
   source would be a fiction. Take the solo-adopt route and say why, which is exactly what the clause is
   for.

---

## Log

- 2026-08-30 — **Five devices ORIGINATED on the India/Silicon Valley set, plus one crossing.** Recorded
  here rather than in §17d because §17d is the crossing register and these did not cross from anywhere:
  they were built for this argument in Simi's own register, so the fusion gate does not apply to them.
  Only `punched-block` crossed, and it is logged in §17d above. All six are Producer B, KEEL cream,
  surface S1, and each is written to be executable without seeing the image.

  1. **`tail-extraction`** — B2 + A5. Draw two origin distributions side by side and shade the right tail
     of each. Redraw those tails as small detached slivers standing on a THIRD, wider distribution, far
     out on its right, with the third curve's own centre marked. Two origins, one extraction, one landing:
     the claim is that the filter selects the tail regardless of which curve it came from. Curves are
     schematic and must be declared as such, because a bell that looks plotted will be read as data.
  2. **`converging-machines`** — C5. Two independent process chains run down the frame in parallel, each
     drawn in its OWN glyph vocabulary (here a door that swings, a funnel that narrows), then both bend
     inward onto one shared node. The separate vocabularies are load-bearing: they are what makes the two
     chains read as unrelated systems rather than two branches of one. The node carries the single accent.
  3. **`untouched-storey`** — C5 + D4. A floor line splits the frame. Below it, N vectors arrive from every
     edge and converge on a cluster of plain marks. Above it, one accent object sits with ZERO vectors
     touching it. The subject of the figure is the empty air around the accent, not the arrows. Do not draw
     a ladder: this device is usually placed near a ladder diagram and must not repeat its geometry.
  4. **`baseline-sort`** — B1. Bars on one shared zero-anchored scale, plus a dashed vertical rule at the
     population share. Every bar is then read as DISTANCE FROM THAT RULE rather than as a length, which is
     what makes over- and under-representation visible instead of asserted. The single bar falling short
     of the rule takes the accent. Requires one source and one denominator for every bar; two sources with
     two denominators is the failure this device was built to replace.
  5. **`identity-marked-row`** — D1. A row naming a real entity carries that entity's own mark, sized as a
     mark and never as a portrait: 46px for a face, 40x27 for a flag, each inside a 2px ink stroke so the
     crop edge reads as drawn. Fixed box plus `cover`, because source assets arrive at inconsistent ratios
     and matching on one axis alone leaves the column unaligned. Bounded by §18d.

  **Two craft findings from the same build, both invisible to every gate.** A figure's text paints
  UNDERNEATH any filled SVG shape unless it is given a z-index above `.tz-svg`, and the label simply
  vanishes at 100/100. And an identity mark attached to a right-aligned label inherits that label's
  ragged edge, so the marks stagger by name length and the longest row juts out alone; put the marks in
  their own column on the page grid.

- 2026-08-25 — **Two devices crossed from a Steep decode, and the decode corrected §19.** Both were built
  on the APAS agent-cohort landing page v8 before they were named, which is the wrong order but the honest
  record. Steep is a serif-on-white analytics page with a peach accent; **none of its palette, type, radius
  or spacing crossed**, which is the §17c weave working rather than a tribute act.
  **`earned-elevation` (register rule, FUSION).** Ration one visual property to exactly one semantic class
  and it stops being decoration and becomes a predicate. On the page the property is elevation and the
  class is the product, so depth means *this is the software and it is real* — the claim a page selling
  unseen software most needs and least deserves to be believed on. The generalisation is the transferable
  half: **a rationed property means something, an unrationed one means nothing**, which is the same law
  §14's fidelity dial and `payload-mark` are both instances of. We extended the ration to MOTION, which
  Steep does not do, and that extension is what made the page read as software rather than a document with
  pictures in it. Written up at §14 EARNED ELEVATION.
  **`refusal-instrument` (E1 variant, FUSION).** Where the argument reaches the place a claim would
  normally sit, put the instrument that would produce the claim, with every value blank. The APAS page
  refuses to multiply a salary by hours saved, so where a savings chart would go there is a baseline card
  with ruled empty fields and a two-line gestural mark carrying no numbers. **It converts a refusal into a
  surface.** A page that declines to state a number normally leaves a hole the reader scores as evasion;
  an empty instrument reads as rigour, because it shows the method and hands it over. E1 already carried
  "the blanks are the product" as a rule, so what is new is not the form but the PLACEMENT — this is a
  rhetorical rule about where an instrument earns its keep. Its one hard constraint: **legal only where
  the refusal is real.** On a page that makes the claim elsewhere it is decoration, and it implies a rigour
  the page is not practising.
  **The correction §19 forced, which is the most useful thing this run produced.** §19's FREE row lists
  *depth* as costing nothing to port. Building the twin proved that is too broad: a drop shadow works by
  subtracting light, so on charcoal there is nothing left to subtract. The two grounds needed different
  *constructions*, not one constant — the ivory version's 4% hairline ring does no work on charcoal and had
  to be removed, and the shadows went from 26% to 55%. **New rule: any channel that works by subtracting
  light is ground-dependent and costs a measurement, whatever the FREE row calls it.** Geometry, position
  and count are free because they neither add nor subtract light. Shadow, glow and scrim all trade in it.
  The free way to carry elevation is a hairline offset or an overlap, both of which are geometry.
  **One drift fixed in passing:** the §1 E1 row still read "no template yet" although
  `instrument-worksheet.html` was built on 2026-08-22 and the intents JSON already recorded it.
- 2026-08-22 — **APAS shipped as a register (`registers/apas.css`), unblocking the "not written yet" line in
  `_roles.md`.** Deck black `#0C0B0A` and ivory `#F1EFE5` grounds, both measured; gold `#C8962E`; Inter plus
  Playfair Display; flat; hard-edged. `audit.mjs` gained an `apas` mode, its font allowlist and its palette,
  and `.reg-apas` is read from the register class rather than inferred. Proven end to end on a real template
  at **100/100, zero hard fails**.
  **The port took DATUM's shape, not KEEL's, and that was the whole decision.** The `apas-brand/` repo (which
  the APAS project CLAUDE.md ranks above the OBSIDIAN and AURUM skills) makes gold "an editorial tint only",
  so mapping `--r-accent` to gold and letting a template paint bars with it would have produced something
  gold-coloured that is not APAS — the identical trap `datum.css` documents. So `--r-accent` is a lightness
  ladder step and `--r-mark` carries the rationed gold. Where OBSIDIAN disagreed with the brand repo it lost
  three times: pure `#030303`/`#FFFFFF` grounds (the repo bans both as surfaces), gold as a paintable weapon,
  and gold `#D4A017` (the repo and STEERSMAN independently both say `#C8962E`).
  **Two findings worth keeping.** (1) OBSIDIAN's light-section gold `#A07810` measures **4.05:1** on both white
  and ivory, which FAILS AA for body text; `.m-light` uses `#7D5F18` at 5.17:1 instead, and the OBSIDIAN skill
  should be corrected. (2) Bebas Neue is **not** self-hosted, so it cannot be a display face without a woff2 in
  `assets/fonts/` plus a `fonts.css` face plus an allowlist entry. Noted rather than substituted, because the
  brand's own impact mode is Inter 900 uppercase and Bebas would be a departure from APAS, not a port of it.
  **Solo adopt, logged per §17:** the register is derived from one source, the `apas-brand/` repo, with no
  fusion. Fusion was declined because a brand register is supposed to reproduce its brand, not blend it.
  `.m-sky` REPLACES gold rather than joining it: two rationed marks is two rations, and the brand bans a rainbow.
- 2026-08-20 — **§19 THE PORTABILITY LAW added** (Simi ratified it out of the twin builds). A device's cost to
  move between grounds is set by WHICH CHANNEL carries its meaning: fidelity, line style, geometry and count are
  FREE (no contrast to invert), colour-carried meaning costs a MEASURED SWAP against §13's table, and a meaning
  whose only working pigment is unavailable on the other ground is BLOCKED — a second design, not a twin.
  Evidence is the three twins built today, not argument: `c7` cost ONE constant, `c10` needed oxblood↔butter
  (9.03/1.44 against 1.13/11.52 — near mirror images), `c3` swapped only its accent while dashed-versus-solid
  crossed untouched. **The actionable half: put the VERDICT in a free channel and spend colour on emphasis.**
  Explicitly does NOT deprecate colour — the §14 payload exception stands, because a colour pointer is read
  faster at small size than a fidelity dial. The law is know-what-you-are-buying, and §17d now records which
  tier each crossing device sits in.
- 2026-08-20 — **`opacity` BANNED as a dimming mechanism for text, all modes, and the gate now enforces it.**
  Rule in `design-rules.md`; check `no-opacity-dimming` in `audit.mjs`, which now also collects each text
  element's EFFECTIVE opacity (its own times every ancestor's). **Negative-tested before shipping**, the same
  way the K39 venn proved `lens-empty`: re-adding `opacity:.72` to c3 drops it to 55/100 with 1 hard fail.
  **Why a ban and not a guideline.** Two failures, both found on c3: the linter reads DECLARED colours, so an
  opacity-dimmed element scored **8.38:1** while rendering **4.03:1** and passed at 100/100 looking washed out;
  and `opacity` composites the DOM subtree only, so marks drawn into the sibling `.tz-svg` layer were untouched
  and the connectors came out BRIGHTER than the boxes they connect. One dim tier had silently become two.
  A gate that cannot see a defect is worse than no gate, because the score gets taken as evidence.
  **Replacement:** a token (`--ink-soft`), or `color-mix(in srgb, <colour> N%, <its ground>)` when the base is
  data-driven. Arithmetically identical to opacity over that ground, but the computed `color` becomes a real
  value the linter can measure.
  **Swept all 48 templates and specimens: 46 pass.** One genuine violation found and fixed (`handdrawn-ladder`,
  inline `opacity:.82/.95` on bar labels). The two remaining failures are NOT from this change and are named so
  they do not get absorbed into it: `tactile-stat` trips butter-on-cream at 1.13:1, which is the open **VE1b**
  cream-register rebuild; `_drafts/dek-specimen-2` hard-fails the font allowlist by design, because the whole
  point of that specimen is showing the two serifs that sit OUTSIDE it.
  **A real parser bug fell out of enforcement.** Chrome serialises `color-mix()` as `color(srgb r g b)` with
  **0-1 floats**; `audit.mjs` scraped digits and read `0.848 0.848 0.846` as `rgb(1,1,1)`, reporting near-white
  text as near-black at 1.42:1. Fixed by parsing the FORM. **Third colour-parsing bug in that file** after the
  rough.js hex strokes and the HLS saturation issue, so the standing lesson is now explicit: colour is PARSED,
  never scraped.
- 2026-08-20 — **⚑ THE INTER BODY IS FLAGGED, NOT SETTLED.** Simi on the build below: *"looks like AI
  slop. I don't know why I don't like the body font."* Recording it undiagnosed rather than guessing a
  law from one reaction. **This does not reopen the dek decision**, which was tested and ruled for a
  one-line standfirst. It questions whether that spec survives being stretched over two paragraphs of
  prose, which it was never tested for. Leading hypothesis is provenance rather than taste: both source
  instances of K42 carry a SERIF body under the hand claim, so moving the body to a grotesque moved the
  template off the device it implements, and `split-scale` dropping to exactly the 2.5× floor is the
  measurable symptom of scale doing work that face contrast used to share. Full evidence, three ranked
  hypotheses and the four-way test a revision session should run: the flagged block at the top of
  `NEXT.md`. Both template files carry the flag. Nothing is ruled and nothing was changed.
- 2026-08-20 — **K42 ships as a two-mode pair, and its body moves to Inter. Both are Simi's rulings.**
  **(1) Two modes.** She asked for a dark twin. The corpus argues against it: KL3 says Kleon's ground flips
  by page FUNCTION, and typeset reading matter runs black on white, which is why the first build shipped
  cream only. Her ruling stands and the cost is recorded in the file rather than hidden: light type on a
  dark ground is harder to read at length, so the long argument belongs on cream and INK keeps it short.
  The two files differ by one class and two mark strokes, because every type colour comes from `--ink`.
  **(2) The argument moves from Fraunces to Inter**, inheriting `.tz-dek` rather than restating a spec,
  per the register-wide dek decision earlier today. Two deliberate deviations, both because this is prose
  and a dek is a standfirst: leading opens 1.28 → 1.5, measure widens 660 → 788.
  **What the change costs, stated plainly:** Bricolage over Inter is grotesque over grotesque, so the
  split now carries on SCALE and WEIGHT rather than on face contrast, and `split-scale` lands at exactly
  2.5×, the gate floor, with no headroom. `class="arg tz-dek alt"` flips it back to Fraunces in one word.
  **What the change taught, and this is the transferable part:** Inter is installed at weight 400 with NO
  ITALIC, so the emphasis could not be styled at all. Law **KL1**, from this same corpus, already answers
  it — in a mono-weight register emphasis is underline, size or ground, never weight — so the stress is now
  a hand underline on the mark layer. **The corpus taught the port how to survive its own font lock.**
  Also caught in this pass: at Inter's larger block the last line ran into the footer, which no gate
  checks. Canvas grew 824 → 980, which is what `essay-inline` permits by design.
- 2026-08-20 — **K42 built as `kleon-claim-page`. SOLO ADOPT under §17c, recorded here as that law
  requires.** Device: the claim is drawn at display scale, the argument is typeset beneath it, and the
  hand is never the body (law KL5). Single source: Austin Kleon `4.31.26` and `4.25.36` (shelf one).
  **Why fusion was declined:** the Kleon shelf is still the only decoded `device_shelf` on disk, so any
  claimed fusion would be manufactured rather than found. **Why the adopt is worth it anyway:** it fills
  the one structural hole in the template set. Every other template is a card carrying fragments, labels
  or list items; nothing carried a PARAGRAPH, so a claim could never be argued on its own canvas.
  It also closes the standing objection that his register needs Simi's typefaces unlocked. It does not:
  the split runs Bricolage 800 against Fraunces, KEEL exactly as locked, and the hand survives in the
  STROKE, one rule under the claim.
  **Enforced, not trusted:** `data-split="claim-argument"` turns on four `audit.mjs` checks (different
  faces, claim ≥2.5× the body, hand face banned from the body per KL5, and a soft floor on argument
  length because under ~25 words this is a subtitle and a quote card would do). Negative-tested by
  collapsing the split to one face at 1.3×, which fails two hard.
  **Two things the build settled.** The body size is arithmetic: the essay-inline floor is 1.76% of a
  680px column = 11.97px, and a 1080 canvas scales by 0.63 into that column, so body type must be ≥19px
  on canvas. Set at 26px. And **no dark twin was built, deliberately** — KL3 says his ground flips by page
  FUNCTION, drawn device pages white on black and typeset reading matter black on white, so a dark
  reading page would contradict the corpus it came from.
  **Surface gap found, not silently patched:** the taxonomy's `label_word_budget` governs LABELS on a
  diagram. This device is a reading page, and no surface in the table describes one. Flagged in `NEXT.md`.
- 2026-08-20 — **DATUM mode added to `audit.mjs`, then deliberately cut back to poster-shaped rules
  only.** Two sessions built a DATUM gate within the same hour: this one added a `datum` mode to
  `audit.mjs`, the other built `scripts/datumqc.mjs` (29 register checks) and wrote into `datum.md` §23
  that **`audit.mjs` should stay KEEL-only because the two gates have different shapes**. That rule is
  right, so six duplicated checks (no-black, two-families, zero-photographs, four-radii, accent pair,
  accent ceiling) were removed here rather than left to rot as a second authority. What `audit.mjs` keeps
  is what is genuinely about being a POSTER: mode detection, the two-family font allowlist, footer
  recognition, the DATUM palette across all three grounds, canvas size and dead space. Plus §11's two
  card bans (eyebrow, display italic), kept only because they are **surface-conditional** and `datumqc`
  has no concept of a card. Those two should move to `datumqc` once it grows one.
  **Method note worth keeping:** the new checks were proved against a deliberately broken fixture
  (`scripts/fixtures/datum-adversarial.html`), which is the ADR-0005 discipline from the Diagram Design
  corpus. It earned its keep immediately: it exposed that DATUM accents painted as ordinary CSS
  backgrounds were invisible to the accent collector, and that an SVG element with no `fill` attribute
  computes to black and was being scored as a failed accent. Neither was visible from a passing run.
  Both fixed, then all seven KEEL templates re-audited at 100 to confirm no regression.
  **Open, and it is a real finding:** `datumqc` fails `gap-rows-graphite` on `ink-on-register` because
  W2 `#d4d1c8` is a template-local colour rather than a register token, and on `empty-middle` because
  24px and 25px type sits in §13's deliberately empty 21-26px band. The first independently confirms the
  caveat logged when W2 was chosen.

- 2026-08-20 — **INK twins built for C10 and C7** (`c10-inverted-u-dark.html`, `c7-walk-away-line-dark.html`).
  Both generated FROM their bone originals, so the geometry is identical by construction — a twin is a token
  swap, not a second design, and that is the whole argument for the seam. Both 100/100.
  **The pair is a clean demonstration of §13.** C10's accent cannot carry across: oxblood is 9.03:1 on cream and
  **1.44:1** on charcoal; butter is 11.52:1 on charcoal and **1.13:1** on cream. Near mirror images, so the twin
  runs butter and the original runs oxblood, and swapping either onto the other's ground would erase the curve.
  `audit.mjs` independently measured the twin's accent at exactly 11.52:1, confirming the table rather than
  trusting it. Both files now carry an edit-both-or-neither note.
  **C7's twin cost ONE constant** (`#211f1b` becomes `#f2f1ec`) and nothing had to be re-measured, because that
  device never had an accent — the audit reports `no accent surfaces found`. A device carrying its meaning in
  FIDELITY rather than COLOUR ports to any ground for free. That is the strongest evidence yet for the §14
  fidelity encoding, and it only became visible on building the twin.
- 2026-08-20 — **the DEK moves from Fraunces to Inter, register-wide** (Simi's call). The line under a bolded
  headline is now `.tz-dek` in `tactile.css`, defined ONCE, with `--tz-dek` = Inter and `--tz-dek-alt` = Fraunces
  kept as an opt-in (`class="tz-dek alt"`). Rubric edited first per the studio rule, then the CSS, then the 7
  templates that carry a dek. Spec: 31px / 1.28 / **-.022em** / full `--ink` / measure ~660px.
  **The diagnosis is the transferable part: Inter is not a corporate face, 24px / 1.32 / soft-grey /
  sized-to-defer is a corporate SETTING** — the exact spec of a SaaS subtitle. Proved by testing a third option
  that kept Inter, went smaller and airier, and read as the MOST corporate of the set. So the fix is to stop the
  dek deferring, not to change the face.
  **Verified from the reference set, not assumed:** Contrarian Thinking's live stylesheet loads ABC Monument
  Grotesk plus **Austin News Headline Condensed at Light and Extrabold only** — display weights. Their serif
  never carries a dek. Lenny's is the same shape (Spectral body on the site, grotesque + marker in the graphics).
  In both, the working face under a headline is a neutral grotesque. This is their WEB register; the graphics'
  own type stays unidentifiable, per the standing raster rule.
  **Two things learned in the build.** (1) Inter is installed at **weight 400 only** — no light, no italic — so
  any future rule reaching for those is unbuildable, and the four templates whose sub was italic Fraunces lose
  the italic. (2) **A measure set in `ch` does not survive a face swap.** `gap-rows` capped its sub at 19ch, which
  in Inter 31px is far narrower than in Fraunces 29px; it wrapped to three lines, pushed the column down and
  tripped `safe-margin` on the footnote. Isolated by reverting the face and re-auditing (100/0 before, 95/1 after),
  so it was confirmed as caused by the change rather than pre-existing. Fixed by inheriting the 660px cap.
  Scope explicitly EXCLUDES `.eye` eyebrows (above the headline), in-figure italic annotations (`.aside`,
  `.gloss`, `.fchip`, `.hedge` — italic-as-aside is an encoding and Inter has no italic) and card body copy.
  Specimens kept at `_drafts/dek-specimen.html` and `_drafts/dek-specimen-2.html`.
- 2026-08-20 — **The register formerly called FOREST GREEN SERIF is now DATUM.** Simi ruled the rename.
  The old name was projOS's inherited colour and named the wrong thing; a colour name cannot survive a
  register growing to three grounds. DATUM names the reference plane every measurement is taken from,
  which is the register's own thesis. Files and the `.fgs` class migrated to `datum.*` / `.dat` across 32
  live files. Dated artifacts keep the old name so the record stays honest.

- 2026-08-20 — **the three crossed devices are BUILT.** `c10-inverted-u.html` (BONE, S1, oxblood),
  `c7-walk-away-line.html` (BONE, S1, **fully achromatic**), `c3-dashed-doomed-path.html` (INK, S3, butter).
  All three 100/100, zero hard fails. `kleon-marks.js` gained four marks: `curve()`, `hump()` (returns its
  own sampling, so a template annotates the same geometry it draws instead of hard-coding leader endpoints
  that drift), `node()` (filled vs hollow) and `aside()` (dashed tether, **no arrowhead**).
  **Three defects caught by reading the PNG that every gate had already passed at 100/100**, which is the
  case for why step 4's read-back is not optional: (1) C10 v01 drew its markers straight through their own
  labels, because the offsets were hard-coded instead of derived from the label boxes; (2) `node()`
  forwarded `fill` to rough.js even when hollow, so every "empty" ring came back faintly hachured — that
  silently destroys the filled-versus-hollow encoding, which IS the verdict in both new devices, so the fix
  went into the mark rather than the template; (3) C3 v01 closed its losing path with a plain downward arrow
  into open ground, and on a stacked layout that arrow points straight at the next section, so the figure
  read *the loud way leads to the narrow way*, the exact inverse of its argument. **An arrowhead always
  means "goes to"; there is no arrow that points at nothing.** Replaced with a stub closed by a hard
  cross-bar, because a bar is a wall and cannot be misread as flow.
  `c7-walk-away-line` is deliberately the proof of the §17d fusion claim: the source encodes its two regions
  in red and green, this runs with **no accent at all**, and it still reads — because the work was always
  being done by one hollow marker among filled ones, not by colour.
  **Note on the gates:** `figqc.mjs` scopes to `.plate svg` (Bible plates) and reports 0 figures for every
  studio template, these included. It did not validate them and was never going to. `audit.mjs` plus the
  read-back is the real gate here, same as the K39 venn build.
- 2026-08-20 — **GRAPHITE named as "the other mode" for the gap device.** Simi rejected the emerald on
  the FOREST ground ("could have used a more neutral, modern bold colour"), so `gap-rows-graphite.html`
  runs the same device on the register's neutral charcoal ground with **gold as the only accent and no
  jade at all**. Nothing was invented: §5 of the register bible added GRAPHITE for exactly this reason
  (a green-black page reads as a brand claim the artifact has not made) and measured gold at 10.14:1 on
  it, so the pair survived the flip without minting a colour. Spending one accent instead of two is the
  restraint doctrine working, not a deviation. **Trigger, scoped and deliberate: "give me the other mode"
  or "graphite" selects this variant.** This is a MODE on one device, ruled explicitly NOT a system-wide
  register change: KEEL cards keep their Fraunces italic subtitle until Simi says otherwise. Residual
  flagged, not silently changed: the ring marks and the small numerals take `--dim` `#8fa39a`, which is a
  sage and still reads faintly green. It is canon for this ground, so neutralising it is a register-level
  edit to the token, not a template fix.

- 2026-08-20 — **DATUM v2. The register is GLOBAL, and the Indoc Systems extraction was fused
  into it.** Simi ruled the register global (legal on APAS, One Water, any venture; KEEL stays Simi-only,
  OBSIDIAN/AURUM stay APAS-only). Added a third ground, **GRAPHITE** (neutral charcoal), with every token
  re-measured per §13's ground-flip law; the FOREST accent pair survived the flip at 10.14 and 9.93 so no
  third pair was minted. Six devices entered by FUSION per §17c: headline tiers (speech-act sizing ×
  declarative-sentence headings), the lightness ladder (5-step ramp × the ground-flip law), the accent
  budget (three-jobs × the one-gold-one-jade pair law), the hero object (edge-entering etching ×
  zero-photographs × the §14 role contract), the component set (inventory × the four-radius law), and the
  icon scale (measured sizes × the §16 glyph floors).
- 2026-08-20 — **Tracking curve. SOLO ADOPT under §17c.** Source: Indoc Systems extraction. Fusion declined:
  the register's §6 already specified per-role tracking in-house and no second corpus carried a competing
  rule, so the adopt refines a house rule rather than importing a foreign one.
- 2026-08-20 — **Motion vocabulary. SOLO ADOPT under §17c.** Source: Indoc Systems extraction. Fusion
  declined: DATUM carried **no motion specification whatsoever**, so there was no in-house
  device to fuse with. Largest single gap closed by the v2 upgrade.
- 2026-08-20 — **Optical depth over grain. SOLO ADOPT under §17c.** Source: Indoc Systems extraction.
  Fusion declined: the only alternative device available was KEEL's riso grain, and fusing it would have
  breached the never-blend rule. Closes the open texture question that had stood in the register since
  2026-08-19: the dark grounds stay flat and take depth from the lightness ladder, blur(62px) on floating
  chrome, and one ambient shadow.
- 2026-08-20 — **first rulings off the Codie decode: C10 adopted, C7 widened, the payload exception approved,
  §17d opened.** (a) **C10 Non-monotonic optimum** — both extremes fail, the win is interior — is genuinely new;
  nothing in the catalogue could say it, and A4 tradeoff is the near miss because a tradeoff is monotonic
  exchange along a frontier where any point is defensible, while this is a peak. Its device carries the
  **unnumbered axis**, which is the grounding-safe form for a relationship Simi believes and cannot measure.
  (b) **P4 was NOT a new intent, and my claim that it was is corrected here.** C7 is literally named
  "Threshold / tipping point" and already lists "marked axis crossing" among its forms. A1, A4, A5 and C3 were
  checked; the code named Threshold was not. C7 is widened to cover its normative reading (the line you SET,
  not only the point where a system flips) and the walk-away line is registered as a variant. No duplicate
  code minted. (c) **The payload exception** (§14) admits exactly one small chromatic mark on the object the
  prose names. It is a POINTER, not a role, so it does not reopen the living-element accent that §14 tested
  and rejected on renders. Pigment measured off §13: oxblood `#7c1d1a` on bone (9.03:1), butter `#f6e3a2` on
  ink (11.52:1), never CT's bright red — **independently the same pigment pair the concurrent K39 venn build
  landed on, which is corroboration from a second build rather than a shared assumption.** Approved on
  argument and an outside corpus, NOT on renders, which is weaker footing than the proposal beside it; the
  settling test is written into §14. Also unenforceable by `audit.mjs` — the mark sits under the probe's area
  floor by design, so a clean audit is not evidence the rule held. (d) **§17d, the crossing register**, now
  records every device on shelf two, K39 included. Two rule refinements fell out of the first run: Simi's own
  devices count as a fusion partner, and an irreducible device can only ever be a solo adopt. The catalogue's
  **"exhaustive by design" claim is annotated as a goal, not a fact** — C10 sat missing and invisible for two
  days, because you never reach for what you cannot name.
- 2026-08-20 — **K39 built into the venn templates. SOLO ADOPT under §17c, recorded here as that law
  requires.** Device: the empty lens named from outside by a leader arrow. Single source: Austin Kleon
  `9.27.54` (shelf one, `Infographic-Bible_Kleon-Extraction_v1.json` → `device_shelf`). **Why fusion was
  declined:** no second source in the corpus holds this move — Jun Yuh's rings sit on a quadrant and the
  Hagy venns are still unsourced — and waiting for one would have left a defect standing. This adopt is a
  FIX, not a style import: text inside the lens is the crowding `figqc` already flags as text-over-text,
  and it is why hand-built venns come back cramped. The second half of the device earns its place
  separately: naming the overlap from outside is what lets the caption HEDGE, and a venn that hedges its
  own overlap argues instead of classifying.
  Built: `templates/kleon-venn.html` (INK, S3) and `templates/kleon-venn-bone.html` (BONE, S1), both
  100/100. `kleonMarks()` gained `venn()` and `leader()`; `venn()` places both labels from the same
  geometry it draws with, so new copy re-fits into the lune rather than drifting into the lens.
  **The rule is a gate, not a sentence:** declaring `data-lens="empty"` turns on two hard checks in
  `audit.mjs` (`lens-empty`, `lens-caption`), the same declare-then-enforce pattern as ISOTYPE MODE in
  §9c. Negative-tested rather than assumed — moving the caption into the lens fails 2 hard, score 47.
  The ground flip was not a colour swap: butter carries the leader at 11.52:1 on charcoal and **1.13:1 on
  cream**, so the bone twin runs oxblood at 9.03:1 measured. One open structural note: the Bible's intent
  schema holds ONE `mine` pointer per intent, so A5's second built device has nowhere to live there.
- 2026-08-20 — **ISOTYPE constraint 6 added (never truncate the domain), and `gap-rows` built as the
  first device fused out of the Diagram Design corpus.** The five existing ISOTYPE constraints all govern
  the MARK; none governed the GROUND, which is the one way a quantity figure lies while every number
  printed on it stays true. Source: the Diagram Design plugin's dumbbell spec (shelf one, craft study
  filed at `Reference Library/Craft Studies/Diagram Design (Cathryn Lavery)/`). The 61px-vs-152px
  arithmetic was recomputed here rather than quoted. Constraint 6 is declarable and therefore checkable:
  `data-domain-floor` / `data-domain-ceil` / `data-domain-basis`, with the basis a soft fail because
  requiring a stated *reason* for the floor is what stops the floor being picked to flatter the gap.
  **`gap-rows` (template + v04 render) is a §17c fusion, not an adopt:** the gap device and the axis law
  from Diagram Design, KL5 *the claim is drawn and the argument is typeset* from the Kleon corpus, and
  Simi's own ISOTYPE key/rounding/categorical-colour discipline, on the §13 charcoal ground with butter
  at 11.52:1. None of the source's skin crossed: not its palette, not its faces, not its container.
  Craft rule learned building it, and it resolves a real tension between §17a and §14: **the hand goes in
  the stroke, never in the position.** Roughness stays 0.7–1.0 on a data mark so the ink reads handmade
  while the centre stays on its computed x. Raising roughness on an insight-role mark moves the datum,
  which is a defect and not a style choice. Two gate findings, neither fixed here: `audit.mjs` reported
  dead-space 92% on a canvas that was visibly a third empty, because it measures DOM extents and the
  layer is `height:100%`; and `figqc.mjs` reported **0 figures** on a template whose figure is entirely
  hand-drawn marks with DOM labels, because it looks for text inside the SVG. KL5-style construction is
  invisible to the figure gate.
- 2026-08-20 — **VE14 closed: the Kleon corpus is fully decoded, 52 of 52 images.** 50 devices and five
  cross-corpus laws, on shelf one per §17c — nothing crossed into the register. Four §1 corpus cells moved
  off empty (C2, C6, C9, D6) and §3 updated; A4, B3, B4, C4 and C8 are now known to be unreachable from this
  source. Two findings that touch this doc rather than the shelf: **KL5, the claim is drawn and the argument
  is typeset** — Kleon keeps the hand at display size and lets machine type carry prose, which dissolves the
  standing "his surface cannot be copied without unlocking KEEL's faces" objection; and **K39, the empty
  venn lens captioned from outside by a leader arrow**, which is the fix for the text-in-lens crowding
  `figqc` flags as text-over-text. Also corrected the ISOTYPE note on the polygon series: it encodes count in
  *side count*, which is countable and exact, so it is not the scaled-area error — it is simply unavailable
  to a quantity claim because the marks grow. Method finding worth keeping: re-checking 23 agent records
  against pixels found the transcriptions sound but **5 of 23 `form` values wrong**, all drifting toward a
  small vocabulary. Trust an agent's verbatim capture more than its classification.
- 2026-08-20 — **§17 THE BORROWING LAW added and approved.** Three rules governing where a device may
  come from, prompted by the Codie Sanchez / Contrarian Thinking intake but written source-agnostic so
  they fire on every corpus: **17a** the hand is a signal not a style (looseness is spec, never traded
  for polish; §14 still assigns it per role, so the insight layer stays exact); **17b** select for
  uniqueness of communication, not attractiveness (a device must name the intent it serves and what the
  current producer fails to do, or it is a look and stays in the SKIN layer); **17c** weave never
  substitute (two permanently separate shelves, and a device crosses into the register only after fusion
  with a second source, or an explicitly logged solo adopt). 17c is not new taste; §9 already rates the
  three-source fusion recipe as the strongest in the set, and the §9b provenance audit independently
  splits single-source extraction from synthesis.
- 2026-08-18 — created. Intent catalogue (25), cross-source law set, the two-axis map, decode status,
  sourcing targets. Analysis only; no Simi-branded output built. Renamed sibling `Visual-Engine-Spec_v1.md`
  to `Visual-Doctrine_v1.md` in the same pass.
- 2026-08-19 — **the surface taxonomy replaces the four-surface list.** Added §16. Five families keyed to the
  DECIDING READ rather than the canvas, 22 surfaces inheriting from them, in
  `Infographic-Bible_Surfaces_v1.json`. `figqc.mjs` now reads that file, so floors and word budgets are
  enforced instead of written down. Independently corroborated the old S1 and S2 values, showed S2 was a
  thumbnail surface misnamed as a hero, and dissolved the 3.5-versus-4.5 argument by splitting the carousel
  into its cover and its interior pages. **Consequence: the nine approved figures now fail the inline floor
  by a hair** (1.57% against 1.76%). Not silently fixed and not silently loosened; see the next log entry
  once it is decided.
- 2026-08-19 — **gate corrected after an independent second pass** (`Craft Studies/Hardeep Anand/Reference_Hardeep-Figure-System-Port-Analysis_v1.md`, written without knowledge of the decode, agreeing with it on five mechanics). It caught a live defect I had shipped: `figqc.mjs` hard-failed any aspect over 0.73, which is a **print** constant from a 6×9 page, so **every 4:5 social card failed by construction**. Aspect is now a note. What replaces it: a tall frame buys more labels, never longer ones, so a label wider than 75% of the frame now fails. Also added the **per-surface glyph floor**, which enforces the Bible's `min_glyph_pct` for the first time (it was written but unenforced since 2026-08-18). Two decisions surfaced and left open: whether S3 rises from 3.5 to ~4.5 to survive the feed thumbnail, and which 2 to 3 motifs commit to recurring.
- 2026-08-19 — **the role contract and the caption recipe are approved and wired.** Added §14 (three roles,
  fidelity as the carrier, the per-surface dial, the register addendum) and §15 (the caption recipe as the
  fourth prompt slot); patched §7 to the four-slot grammar. Decided on renders, not on argument: the accent
  option was tested and **rejected**, so the 2026-08-18 achromatic illustration register stands unchanged.
  Tested at S1 only; S2, S3 and S4 ratios are flagged untested. Proof in `outputs/role-contract-proof/` and
  `outputs/figure-fidelity-test/`. Built `scripts/figqc.mjs` in the same pass, which caught 22 defects across
  two passes including six labels sitting on strokes that eye review had missed.
- 2026-08-19 — **fifth source decoded: Hardeep Anand's THE STEERSMAN figure system** (89 figures, 20 pages).
  Decode at `Craft Studies/Hardeep Anand/Reference_Hardeep-Figure-System_v1.md`. Added a §3 row and marked
  four §4 gaps filled (C7, D3, D1, B1). Independently confirms the objects-over-people law found in §6.
  Two proposals are held OUTSIDE this doc pending accept/kill: a **role-colour contract** (colour meaning a
  role inside the frame, not only a pillar) and a fourth **CAPTION RECIPE** slot in the §7 grammar. Neither
  is wired here yet.
- 2026-08-18 — recovered 8 hero sketches that existed only on a CDN and saved them locally. Added §6: the
  value law, the three non-colour premium levers, and Simi's approved illustration register (black on bone,
  no accent). Logged the missing accent-salience audit check and a probable third axis (chromatic ↔ achromatic).
- 2026-08-19 — **the register is built and proven.** Fused Kleon (inversion, solid masses, hand tools),
  Urban (annotation arrow, unit grid) and CT (metaphor discipline) into two registers, INK and BONE. Added
  §7 the three-slot grammar + 2 new laws, §8 the reusable register blocks, §9 four proven intent recipes
  with recipe-writing rules, §10 the producer routing rule (image-gen may never render text or numbers, which
  resolves where Kleon's diagram types live), §11 the orchestrator loop, §12 honest state including the
  producer-divergence fork. Renders in `hero-sketches/2026-08-19_*`.
- 2026-08-18 — recovered 8 hero sketches that existed only on a CDN and saved them locally. Added §6: the
  value law, the three non-colour premium levers, and Simi's approved illustration register (black on bone,
  no accent). Logged the missing accent-salience audit check and a probable third axis (chromatic ↔ achromatic).
- 2026-08-19 — **VE2 built.** `accent-salience` check added to `audit.mjs`, enforcing the value law at 3:1
  against the ground. Calibrated: kleon templates 100/100 clean (min 9.15:1 on charcoal); `tactile-quote`
  and `tactile-numbered` now correctly flag at 1.42:1 and 1.75:1 on cream. Those failures are the open work
  in VE1b, not bugs. Two parser bugs fixed while building it: the colour helper only handled `rgb()` and
  mangled rough.js's hex stroke attributes into `NaN`, and structural ink-coloured marks were being counted
  as accents. Law 14 added to `references/visual-principles.md`.
- 2026-08-19 — **VE1b built: the cream register law.** *Colour lives in fills, ink carries lines.*
  Deepening the pastels was tested numerically and rejected: butter cannot clear 3:1 on cream without
  becoming bronze (`#9a7220`, 3.85:1), which would cost the butter pillar entirely. Instead the pastel
  fill keeps the hue and a hand-drawn ink keyline supplies the value at 14.48:1. `accent-salience` was
  extended to credit a keylined fill by geometry. Three sub-rules learned in the build: line marks are
  always ink; never run a keyline AND an underline; keylined highlights force line-height ≥1.2 or the
  keyline strikes the line above. `tactile-quote` and `tactile-numbered` rebuilt, both 100/100.
- 2026-08-19 — **VE13 built.** Six variants for the text-only intents, each on a different device:
  escalating unit / spine / tally for D5, struck substitution / artifact / counter-voice for D4.
  All 100/100. Recipes in §9b. Root diagnosis: a quote card and a numbered list both fail the §0 strip
  test, and the keyline fixed salience but not emptiness. Also removed the eyebrow label from the cream
  register as an AI tell (Simi), and fixed a real audit bug where `contentBox` counted only leaf text
  nodes, making any paragraph containing an inline highlight invisible to dead-space (reported 31% on a
  card filling 78%).
- 2026-08-19 — **Dark variants of all six VE13 devices built** (`*-dark.html`), all 100/100. The dark
  versions deliberately **drop the keyline**: on charcoal the pastel fill already clears 7-11.5:1, so a
  bone keyline would be a redundant second frame (law 9). Marks are bone, knock-outs and scrap fills
  moved to `#292826` / `#232220`. One bug caught: `quote-c-counter-dark` used a custom `em` rule instead
  of `.tz-hi`, so tactile.css's dark text-flip never fired and bone text landed on periwinkle (AA fail).
  **Rule: use `.tz-hi`, never a hand-rolled highlight, or dark mode will not follow.**
  Eyebrow labels also stripped from `kleon-quadrant`, `kleon-struck-pair`, `kleon-flowchart`.
  Template count now **12 VE13 variants + 5 kleon + 5 tactile**.
- 2026-08-19 — **PROVENANCE AUDIT (honest).** Of the six VE13 devices, three are directly extracted from
  images actually opened (escalating unit = Kleon polygon progression; struck substitution = Kleon
  TURN ON/LOG OFF; artifact = Kleon crumpled letter + Codie phone screens). Three are synthesis:
  **spine is mine**, tally is Urban's unit-grid intent rather than a tally reference, counter-voice is
  Urban's arrow plus my own two-voice structure. **Only ~12 of the 53 Kleon images have been opened.**
  The 5 kleon templates and the 8-device README table were both built from that same partial sample.
  41 images remain unmined and are the cheapest source of new devices.

---

## 18 · THE ENRICHMENT LAYER (approved 2026-08-20)

§1 names what a visual DOES. §17 governs where a device may come from. Neither captures the third
thing: **the small concrete marks that make a frame feel made rather than generated.**

Flags beside city names. An avatar on a quote. A source mark in the corner. Arrows between nodes. A
drawn rank numeral. These are not devices, because the frame works without them. They are not skin,
because they survive a register swap. Having no slot of their own, they were being dropped on every
build, and the output came back competent and lifeless.

**Trigger:** a rebuild of the Lenny's ranked-bars omitted the flags that publication puts on every row.
Nothing in the pipeline would ever have caught it. Simi did.

### 18a · The test

An enrichment earns its place only if it is **identity-bearing** or **provenance-bearing**. It answers
*which one is this*, or *where did this come from*. If it answers neither, it is decoration, and it
stays out.

**Checkable form:** if a row, card, node or bar NAMES AN ENTITY, that entity gets a mark. A list of
named things carrying no marks is under-enriched — the reader is being made to *read* what they could
have *recognised*. This belongs in `scripts/audit.mjs` beside the no-literal-colour check.

### 18d · THE LIMIT — an identity mark can be correct and still be wrong (2026-08-30)

18a asks whether a mark is identity-bearing. That test passes too easily. A mark can name the entity
honestly and still change what the figure argues.

**The rule: a national mark is provenance ONLY where nationality is the axis. On a figure whose argument
is structural, a national mark set beside an OUTCOME column converts it into an ethnic claim.**

Worked, because it nearly shipped. The India/Silicon Valley set has a matrix, `founded-vs-runs`, whose
rows are seven named people and whose columns are FOUNDED IT and RUNS IT NOW. Every row names an entity,
so 18a says every row takes a mark, and the obvious mark is a flag. Four Indian flags would then have sat
against an empty FOUNDED column and three American flags against a filled one. Every flag would have been
factually right and the figure would have read as a chart about ethnicity, which is the exact reading the
essay spends two thousand words dismantling.

The flags went instead onto `two-machines`, where the columns ARE "the american door" and "the indian
funnel" and nationality is the subject rather than a correlate of the outcome.

**The check, before any national, racial, gendered or religious mark goes on a figure:** cover the
argument and read the marks alone. If the marks by themselves assert a cause the figure does not claim,
the mark is wrong however true it is. Faces were fine on that same matrix, because a face says *which
person* and does not name a category.

### 18b · Enrichment is bounded by the surface

Below roughly 24px a stroked mark becomes a grey smudge. **When a mark fails at size, change its form,
not its scale.** Proven the hard way: accurate stroked flags rendered as empty boxes at 20px, and the
port was not a bigger flag but a two-letter chip — legible at any size, and importing no borrowed
colour, which this system stands down for anyway.

### 18c · Producer routing for enrichment

**System iconography is always Producer B — inline SVG stroked in `currentColor`.** This is mechanical,
not aesthetic. A generated raster cannot inherit the accent when the mode rotates, cannot invert for
dark mode, and cannot waver in loose mode. The moment a mode swaps it is the single wrong mark on an
otherwise correct frame.

Image generation is correct for the **illustrative** layer only: covers, hero objects, metaphor
figures — anything with no text, no data and no mode dependency. That is what Producer A already is.

> **The seam.** Producer B draws anything that must respond to a register or a mode.
> Producer A draws anything that only has to be beautiful once.

The bank of observed enrichments is shelf one, at
`Reference Library/Craft Studies/Infographic Bible/Infographic-Bible_Enrichment-Bank_v1.json`.
It is one creator deep and stays a hypothesis until a second corpus corroborates it.

---

## 19 · THE PORTABILITY LAW — what a device costs to move between grounds (approved 2026-08-20)

§13 says value inverts with the ground. §14 says fidelity carries the role. This is the consequence of
putting those two together, and it only became visible on the day three devices got ground twins built
back to back.

**The claim: a device's cost to port between BONE and INK is set by which CHANNEL carries its meaning,
and nothing else.** Not by how complex it looks, not by how many marks it has.

### The three tiers, with what each one actually cost

| Cost | Channels in this tier | Why | Measured this session |
|---|---|---|---|
| **FREE** | fidelity (filled vs hollow) · line style (dashed vs solid) · geometry, position, depth · count | None of these has a contrast to invert. They mean the same thing on any ground | **`c7-walk-away-line`**: the whole twin was ONE constant, `#211f1b` → `#f2f1ec`. Nothing was re-measured because there was no pigment to re-measure. `audit.mjs` reports `no accent surfaces found` |
| **A MEASURED SWAP** | anything colour-carried | The pigment must be re-checked against §13's table, and the right answer is usually a different pigment, not the same one adjusted | **`c10-inverted-u`**: oxblood 9.03:1 on cream and **1.44:1** on charcoal; butter 11.52:1 on charcoal and **1.13:1** on cream. Near mirror images. **`c3`**: same swap, but only its accent moved — dashed-versus-solid crossed untouched |
| **BLOCKED** | a meaning whose only working pigment is unavailable on the other ground | There is no twin, only a second design | Not hit yet. It is the predictable failure once a device needs a hue the other ground bans |

### Qualification (2026-08-25): depth is free, a cast shadow is not

The FREE row lists **depth** among the channels that cost nothing to port. Building `earned-elevation`
across a warm-ivory ground and a warm-charcoal one proved that claim is too broad, and the distinction
it hides is worth keeping.

**Depth is free. A drop shadow is a pigment wearing depth's clothes.** A cast shadow works by darkening
what is behind it, so on a dark ground there is nothing left to darken and the elevation vanishes. The
APAS page needed two different specifications, not one constant:

| Ground | Specification | What changed |
|---|---|---|
| Warm ivory `#F4F2EA` | a hairline ring at 4% plus two charcoal-keyed shadows at 26% and 18% | the baseline |
| Warm charcoal `#141310` | the ring dropped entirely, one shadow at **55%** and one at 40%, both further offset | **the construction changed, not only the value** |

That is more than a measured swap of a value; the light ground's ring does no work on charcoal and had to
be removed, so the two are not the same device with a different number. The tier is still MEASURED SWAP
rather than BLOCKED, because elevation does survive both grounds. But it survives by being rebuilt.

**The rule this yields, and it belongs with the §19 test:** if a channel works by *subtracting* light, it
is ground-dependent and costs a measurement, whatever the FREE row calls it. Geometry, position and count
are free because they add nothing and subtract nothing. Shadow, glow and scrim all trade in light and all
cost. The honest way to carry elevation for free is a hairline offset or an overlap, both of which are
geometry.

### The design consequence, which is the point of writing this down

**When you design a new device, put the VERDICT in a free channel and spend colour on emphasis.**

`c7` is the proof. Its source encodes two regions in red and green; ours encodes the same verdict in one
hollow marker among filled ones. That single decision is why the source's version is stuck to its palette
and ours runs on any ground, survives a colour-blind reader, and cost one line to twin.

### The test, before you build

> Name what has to change to put this on the other ground.
> A **constant** → it is portable. A **pigment** → it costs a measurement, so budget it.
> The **encoding itself** → you do not have a twin, you have a second design. Say so.

### This does NOT make colour a defect

The §14 payload exception exists precisely because a colour pointer is read faster at small size than a
fidelity dial is, and directing the eye inside an illustration is a job fidelity does poorly. The law is
not "avoid colour." It is **know what you are buying**: colour buys speed of read and costs portability,
fidelity buys portability and costs a little speed. Choose per surface, and never by accident.

**Standing consequence for the crossing register (§17d):** when a device crosses, record which tier it
sits in. A found device that is colour-carried is not cheaper to adopt just because it looks simple.
