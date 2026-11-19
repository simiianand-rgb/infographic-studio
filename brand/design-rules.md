# Infographic Studio — Working Design Rules

> **Provenance:** seeded from **KEEL v1** (`About Me/Identity Infrastructure/KEEL_Design-System_v1.md`) on 2026-08-07. This is the studio's **own, editable** rule layer. It will diverge from KEEL as the infographic look develops. KEEL canon is never edited in place; a keeper revision here flows back to KEEL only on Simi's explicit sign-off. **This file is the QA rubric** — the visual QA pass scores against it, so when the look changes, change it here first.

## Canvas
- Exactly **1080 × 1350** (LinkedIn/social portrait, 4:5). Export at **2×** (2160 × 2700 retina PNG).
- Content fills the frame. **No dead space**, no orphan whitespace at the bottom.
- Safe padding: 72px sides / 64–72px top / 40px bottom (footer sits inside).

## Color — one candy per poster
- Cool-gray base `--bg #f4f4f4`, ink `--ink #212121`. **The whole poster is ONE section, so it gets ONE candy** = its `--tint`.
- Pillar → candy (fixed wayfinding): **AI & Tech = blue** (`--ink-blue`), **Money & Career = lime** (`--ink-green`), **Culture = pink** (`--ink-pink`), **Body & Health = yellow** (`--ink-yellow`). Set via `class="canvas <blue|lime|pink|yellow>"`.
- The tint colors: the top accent bar, numbers, chips, rules, punch dots, step nodes, the comparison winner, the stat number, the Caslon accent word. **Candy never colors body text.**
- `--card #fff` panels; hairline borders `--line`. Status colors (`--ok`,`--amber`) only inside mockups (rare here).
- Optional `class="canvas flood <candy>"` floods the whole bg with candy — high-stop only (a single-number stat poster). Use sparingly.

## Type — three faces, none monospace
- **Display / headline:** Bricolage Grotesque 800, `letter-spacing:-.02em`, `line-height:.94`. `.ig-title` default 76px; `.xl` 98, `.lg` 86, `.md` 62.
- **Body:** Inter 400, **≥16px always** (posters run 21–28px; the 15px floor is a hard QA fail if crossed).
- **Accent:** one Libre Caslon Text *italic* word max per poster (`.caslon`), colored with `--tint`.
- **Case law:** headline ≤6 words → UPPERCASE (`.up`); 7+ words → sentence case. Caslon accent stays italic either way.
- **Labels = pill chips** (`.chip` / `.chip-soft`), never letter-spaced monospace.

## Layout primitives (in `infographic.css`)
- `.canvas` → `.ig-head` (eyebrow chip + `.ig-title` + `.ig-sub`) → `.ig-body` (the treatment) → `.ig-foot` (footer).
- Treatments: `.nlist/.nrow` (numbered list), `.cmp` (comparison, winner takes `.win`), `.steps/.step` (vertical spine), `.stat-hero/.stat-cards` (stat). Punch dots via `class="canvas punch"`.

## Footer (always visible)
- `.ig-foot`: circular headshot (`assets/headshot.png`, 74px) + **Simi Anand** + one handle/CTA line. Never dropped, never covered.

## Copy — anti-slop (hard gate)
- **No em dashes**, no spaced-hyphen dashes between clauses. **No emoji.** Deny-replace ≤1. Real names.
- **Every number in a real proof bank or marked `[VERIFY]`.** Never render an invented stat/quote/credential on a publishable asset.
- Final copy pass routes through **`anti-ai-language-gate`** before export.

## Anti-slop visual gate (ship nothing until every row is true)
- [ ] Canvas exactly 1080×1350, content fills it, no dead space
- [ ] One candy per poster; candy never on body text
- [ ] Bricolage display headline (not Inter-800); one Caslon italic accent max
- [ ] All text ≥15px (posters ≥21px in practice)
- [ ] Pill chips, **no monospace labels**
- [ ] **No emoji**, **no box-shadow / drop-shadow soup**; hairline borders + punch dots
- [ ] Footer present (headshot + name + handle)
- [ ] Copy through anti-ai-language-gate; no invented numbers
- [ ] Register scope respected: KEEL is Simi personal-brand only and never APAS; DATUM is global (Simi, APAS, One Water, any venture) as of 2026-08-20. APAS keeps OBSIDIAN/AURUM for its own register.

## QA score
Deterministic checks (`scripts/qa-check.mjs`) + this visual rubric → **≥95/100 before Simi sees it.** Deterministic hard-fails (wrong canvas size, sub-15px text, emoji, box-shadow) cap the score below pass regardless of looks.

## THREE modes (marker added 2026-08-25)
The engine has three modes, chosen per piece:
- **Sharp mode (KEEL posters)** — `brand/tokens.css` + `brand/infographic.css`, fixed 1080×1350. For authority/business pieces. Rules above.
- **Hand-drawn mode (WBW-inspired explainer)** — `brand/tokens.css` + `brand/handdrawn.css`, white background, **handwriting type** (**Casual Human** titles + Shantell Sans body + Caveat marker annotations — see THE HAND below), **rough.js** wobble for diagrams/arrows, variable size/aspect (**newsletter-native**). For explainer/story pieces and inline newsletter graphics. Archetypes: `handdrawn-unit-grid` (the "one unit tiled to scale" mechanic), `handdrawn-annotated` (central object + marker callouts). Reverse-engineered from `Reference Library/Craft Studies/Tim Urban/Reference_Tim-Urban-Graphics-System_v1.md`. Same grounding gate: real or `[VERIFY]` counts only; drawn characters read as illustration, never fabricated data.

## MARKER MODE — one hand does everything (2026-08-25)

`brand/marker.css`, class `.mk-canvas`, face **Walona Handraw**. Simi's third licensed
face and the studio's third mode.

**The thesis, and it is the whole mode: one hand, and hierarchy from size and weight
alone.** Hand-drawn mode is a committee — Shantell Sans sets the body, Caveat writes the
margin note, Casual Human takes the title, rough.js wobbles the shapes. Four things, each
doing a job the others cannot. Marker mode is one voice.

**It earned a mode by capability, not by looks.** Walona is the only hand here with a real
lowercase that still reads at 14px: monoline at 0.9:1 contrast, hairline 1.10px at 16px,
x-height 73% of cap. It does not go sub-pixel, which is why it holds where Editorial Today
would break and where Casual Human cannot go at all. That is what lets one face hold a
whole surface without help — and a face that can do that is a mode, while a face that
cannot is a token.

**The constraint is the point.** There is no second face to reach for. There is 400, there
is 700, and there is size. No italic exists, so emphasis is weight and a synthesised slant
is banned — a slanted marker hand reads as a rendering bug. If a layout needs a fourth
signal of hierarchy, the layout is too complicated.

**Use it for** the surfaces where the argument should feel handed to you rather than
published at you: an explainer beat, a story frame, a personal aside, a newsletter figure
that must not look designed.

**Never use it for data.** Numbers, comparisons, proof cards, anything with a citation.
A marker hand carrying a statistic reads as a claim someone made up, which is exactly
backwards from what a statistic has to do. That work is DATUM's.

**THE ONE HARD RULE, and it is enforced.** Walona maps 40 accented characters to their
**bare letter** — `Á` renders as a plain `A`, with no missing-glyph box and no warning.
This is the same flaw Casual Human has and it is **much more dangerous here**, because
this mode sets BODY COPY and body copy is where names live. `scripts/audit.mjs` carries a
hard `marker-no-accents` check that reads the source text rather than the render, because
the render looks fine. Negative-tested before shipping: "Beyoncé and Chloé ... naïve" drops
the template from 100 to 55 with one hard fail and names the exact characters. **Do not
disable it.** Write the name in another face, or keep it out of the mode.

Also absent: en dash, em dash, ellipsis. The em dash is banned by the copy gate anyway.

**On the site too.** `--font-tz-marker` in `layout.tsx` and a `.mk` scope in `globals.css`
carry the same rules — but **the site has no gate**, so the accent rule there is manual.

**Surface, not mode, sets the fill law.** A marker piece on S2/S3/S4 owes the poster
fill threshold like anything else; only an S1 inline figure gets the loose one.

## THE BUY-CHECK — no face enters the register unmeasured (2026-08-25)

**Run `python3 scripts/typecheck.py <font-or-dir>` before a new typeface is wired into
anything.** Not after it looks right in a mockup. Before.

Three faces arrived in one day and every one carried a defect the vendor page did not
mention, each of which decided that face's role: Casual Human is unicase and maps every
accented character to its bare letter; Editorial Today splits three of its nine styles
into separate families that each declare themselves Regular, and its Regular hairline is
sub-pixel at body size. None of that is exotic. It is what stock packs are like.

The check reports six things and exits 1 on a hard finding, so it can gate a build:

1. **Family naming** — does the pack split its weights across families? That is the trap
   where `font-weight:600` silently returns a faux-bolded Regular. `--emit-css` prints a
   corrected single-family `@font-face` block.
2. **Coverage** — and specifically whether accented characters are *absent* or, worse,
   **mapped to the bare letter**. The second is silent: no missing-glyph box, no warning,
   the mark simply gone.
3. **Case** — unicase detection by topology, not proportion. A hand face draws its
   "lowercase" capitals as separate glyphs with natural variation, so measuring bounding
   boxes proves nothing; a real lowercase `e` and `g` carry more contours than `E` and `G`.
4. **Weight** — ink area per style, so a claimed 100 that weighs like a 300 is visible,
   and a ladder that is not really a ladder fails hard.
5. **Stroke contrast and the size floor** — the hairline in px at a target size. Under
   1px it will not survive a 1× screen. That is where the body floor comes from. A
   monoline face says so instead of reporting a meaningless number.
6. **Italics** — drawn or merely flagged, and which weights have no italic at all.

**It reads files, not taste.** It cannot tell you whether the face is any good, whether
it is Simi's, or what the licence permits. Look at the specimen too, always.

**Why it is a script.** Same reason as `docshell.py`: a rule you have to remember is a
rule you skip on the day you are in a hurry. It has already caught an error of mine —
I told Simi from a screenshot that Casual Human's Bold "barely differs" from its Regular.
Measured, the Bold carries **1.53× the ink**, a stronger step than Editorial Today's Bold
at 1.34×. Eyeballing a weight at card size is not measuring it.

**When a finding fires, it does not disqualify the face — it decides the role.** Write
the limits into this file next to the token, then wire it. That is how both faces above
ended up correctly scoped instead of correctly rejected.

## THE BODY SERIF — Editorial Today supersedes Fraunces (2026-08-25)

KEEL's body, quote and byline serif is **Editorial Today**, another face Simi bought rather than one
a session picked. Tokens: `--tz-body` (tactile.css) and `--r-label` (registers/keel.css). **Those two
move together or the register drifts** — the role-variable layer and the tactile layer are the same
decision written twice.

**Scope is BODY ONLY, on Simi's wording.** Display stays Bricolage Grotesque 800. The dek stays Inter
(`--tz-dek`, ruled 2026-08-20). The quote card's oversized serif in `handdrawn-quote` is display, not
body, and was left alone. `--tz-dek-alt` still points at Fraunces: it is an opt-in alternate nobody
reaches for, and repointing it would be a dek decision made under a body mandate.

**Fraunces is superseded, not deleted.** It stays declared in `fonts.css` and on every `audit.mjs`
allowlist so artifacts built before today keep auditing clean. No new KEEL work reaches for it.

**Three things measured off the OTFs, which change how it is set:**
1. **The vendor pack is mis-named, and `fonts.css` fixes it.** Thin, SemiBold and ExtraBold ship as
   their own families (`Editorial Today Thin` / `SemBd` / `ExtBd`), each declaring itself Regular.
   Ask the vendor naming for weight 600 and you silently get a faux-bolded Regular. All nine faces
   are re-declared here under one family at their true weights. Never "correct" them back.
2. **The hairline is sub-pixel at body size.** Regular's thin stroke is 0.64px at 16px type — under
   one device pixel on a 1× screen, where it goes patchy. **15px is the floor**, and it looks thinner
   on a dark ground than a light one. The 15px audit floor already enforces this by accident; the
   reason is now written down.
3. **The weights are genuine** (ink area 0.81 / 1.00 / 1.18 / 1.34 / 1.45 relative to Regular), but
   the face called **Thin is a Light** — it declares weight 100, carries the ink of a 300, and is
   declared 300 here because that is what it weighs. Its contrast is 3.1:1 and its hairline is 0.40px
   at 16px, so it is **display sizes only**. SemiBold has no italic. **No style has an ellipsis
   glyph** — type three periods.

**Register hygiene:** Editorial Today is now a KEEL face, so it was added to `KEEL_FAMS` in
`datumqc.mjs`. A KEEL face inside a DATUM artifact is a register violation and that list is the only
thing that catches it — a new KEEL face not added there passes silently.

**Licence [VERIFY]** — the open question is written up once, for both licensed faces, at
`assets/fonts/LICENCE-OPEN-QUESTION.md`. Short version: local rendering is not in doubt;
**serving the font file from a public site is the clause that varies**, and the vendor could
not be established from the files. The site patch is deliberately prepared and unapplied
until that is answered.

## THE HAND — Casual Human is the handwriting source of truth (2026-08-25)

Every handwriting face in this studio before today was picked by a session, not by Simi. **Casual
Human is hers**: bought and licensed from TomatStudio, installed on her machine, self-hosted here as
`assets/fonts/casualhuman_{regular,bold}.woff2`. When a graphic needs to look handwritten, this is
the hand. It is not a suggestion or one option in a menu.

**Invoke it whenever a mark has to read as written by a person rather than set by a machine:**
a hand-drawn explainer title · a label or callout on a drawn figure · a caption under a diagram ·
an on-screen word in a video frame · a cover where the format calls for the hand · a chart
annotation pointing at the one number that matters. Token: `--hd-hand` (hand-drawn mode) and
`--tz-hand` (KEEL/tactile). Never hard-code the family name.

**Two hard limits, measured off the files, not guessed:**
1. **It is unicase.** Lowercase renders as a smaller capital. A title set in it reads as caps by
   construction — fine and strong at title size, wrong for anything long. **Never body copy.**
2. **It carries no diacritics.** Á É Í Ñ Ó Ü come out bare as A E I N O U, with no missing-glyph
   box and no warning. A name or loanword with an accent is **silently wrong**, which is worse than
   visibly broken. Any accented word goes in another face, every time.

**Which is why Caveat stays.** Casual Human is the loud hand; Caveat is the quiet one. The
sentence-case margin note, the aside, the "smart friend marked it up" annotation is still Caveat's
job, because that job needs lowercase and Casual Human does not have it. Two hands, two jobs. This
is a division of labour, not a leftover. Shantell Sans keeps hand-drawn **body** text for the same
reason. A template that genuinely needs a lowercase title overrides one token:
`style="--hd-hand:'Shantell Sans'"`.

**Licence [VERIFY].** Stock-pack licences usually cover commercial use but not redistribution or
large-scale webfont embedding. The woff2 files here are self-hosted for Simi's own renders. Confirm
the terms before this face ships inside a public site's CSS.

## MODE MENU (hand-drawn) — pick per graphic
Two independent axes; add classes to `.hd-canvas`, compose freely (e.g. `kraft`, `editorial grain`, `blueprint graph`). Default = candy palette on warm paper.

**Paper / surface:** `plain` (warm off-white) · `grain` (faint noise) · `ruled` (notebook) · `dotgrid` · `graph` · `legal` (yellow pad) · `kraft` (tan) · `aged` (vignette) · `blueprint` (deep blue, light ink) · `chalk` (dark board, light ink).
**Palette / accent:** candy (default, bright KEEL) · `editorial` (muted dusty) · `earth` (terracotta/olive/clay) · `jewel` (emerald/plum/teal) · `ink` (warm mono) · `highlighter` (marker-swipe accent).

Dark modes (`blueprint`, `chalk`) flip ink to light; hand-drawn text uses `color:inherit` so it stays legible. Every mode passes the audit at the same bar. Menu is open — add a mode = add a class.

## Hand-drawn: no stark white + variation themes (2026-08-10)
- **Base is warm paper** `#faf6ee` + warm near-black `#241f19`, never stark `#ffffff` (flat opaque white reads AI-generated). Standing rule.
- **Variation themes** (add a class to `.hd-canvas`, compose freely): `grain` (faint self-contained noise), `ruled` / `dotgrid` (paper texture), `editorial` (refined muted palette — dusty rose / slate / sage / ochre on ivory), `highlighter` (marker-swipe accent), `ink` (warm monochrome). Live in `handdrawn.css`.
- Templates read candy vars from the `.hd-canvas` element (not `:root`), so theme overrides apply to JS-drawn shapes too.

## NO OPACITY DIMMING — dim with a token, never with `opacity` (2026-08-20)

**Hard rule, all modes, enforced by `audit.mjs` (`no-opacity-dimming`).** Text may not be dimmed with
`opacity`. A dim tier is a COLOUR, and it gets declared as one.

**Why, and both reasons cost something to find.** Discovered on `c3-dashed-doomed-path`:

1. **The linter reads DECLARED colours, so opacity makes the score lie.** That template's losing path
   declared `--ink-soft` and reported **8.38:1**, while `opacity:.72` rendered it at **4.03:1**. It passed
   at 100/100 while looking washed out. A gate that cannot see the defect is worse than no gate, because
   the score is taken as evidence.
2. **`opacity` composites the DOM subtree only.** The dashed connectors are drawn into the sibling
   `.tz-svg` layer with their colour set directly, so CSS opacity never reached them. The arrows came out
   BRIGHTER than the boxes they connect. One intended dim tier had silently become two.

**What to do instead:**
- Use an existing token: `--ink-soft` is the secondary tier and exists for exactly this.
- When the base colour is data-driven and there is no single token to reach for, derive one with
  `color-mix(in srgb, <colour> N%, <the ground it sits on>)`. That is arithmetically identical to opacity
  over that ground, with the one difference that matters: the computed `color` becomes a real value the
  linter can measure.
- Keep the drawn layer in step. If a mark in `.tz-svg` represents the same tier, give it the same value.

**Scope is TEXT.** Non-text decoration may still use `opacity` — the grain overlay, hairline rules. It
carries no reading, so there is no contrast to misreport.

**Parser note (found while enforcing this).** Chrome serialises `color-mix()` as `color(srgb r g b)` with
**0-1 floats**. `audit.mjs` scraped digits and read `0.848 0.848 0.846` as `rgb(1,1,1)`, reporting
near-white text as near-black at 1.42:1. Fixed by parsing the FORM instead of scraping digits. Third
colour-parsing bug in that file after the rough.js hex strokes and the HLS saturation issue — the standing
lesson is that colour must be parsed, never scraped.

## The DEK is Inter, and it does not defer (2026-08-20)

The **dek** is the line sitting directly under a bolded Bricolage headline. It was Fraunces across the
whole tactile register. Simi rejected that. The dek is now **Inter**, with Fraunces kept as an opt-in
alternate, and it is set to a specific spec rather than left to each template.

**The spec (`.tz-dek`, defined once in `tactile.css`):**

| | value |
|---|---|
| face | `var(--tz-dek)` = Inter 400 |
| size | 31px |
| line-height | 1.28 |
| letter-spacing | **−0.022em** |
| colour | `var(--ink)` at full strength, **not** `--ink-soft` |
| measure | capped ~660px, so it wraps to two lines |

**Why these numbers and not others.** Inter is not a corporate face; 24px / 1.32 / soft-grey /
sized-to-defer is a corporate *setting*, and it is the exact spec of a SaaS subtitle. The fix is to stop
the dek deferring: make it bigger, track it in hard, and give it full ink. Two of those three break the
association on their own. Tested against a smaller-and-airier option and a same-size-but-tighter option
(`_drafts/dek-specimen-2.html`); the airy one stayed the most corporate of the three, which is the
evidence that **size and deference, not the typeface, were carrying the feeling.**

**Constraint that shaped it:** Inter is installed at **weight 400 only** (`inter_0..6.woff2` are
unicode-range subsets of one weight). There is no light and no italic. Any rule that reaches for
"Inter Light" or "Inter Italic" is unbuildable until someone adds font files.

**What the reference set does, verified.** Contrarian Thinking's live stylesheet loads **ABC Monument
Grotesk** (regular/medium/bold + italics) and **Austin News Headline Condensed** at **Light and Extrabold
only** — display weights. Their serif never carries a dek. Lenny's is the same shape: Spectral body on the
site, a grotesque plus a marker face in the graphics. In both systems the working face under a headline is
a neutral grotesque. This is the WEB register in both cases; the graphics' own type stays unidentifiable,
because rasters bake it in.

**Scope, exactly.** The dek only. Not the same thing as:
- **`.eye`** — the eyebrow that sits *above* the headline (`tactile-stat`, `tactile-comparison`,
  `tactile-timeline`). Different slot, unchanged.
- **italic annotations inside a figure** (`.aside`, `.gloss`, `.fchip`, `.hedge`) — italic-as-aside is what
  separates them from upright claims, and Inter has no italic, so moving them would destroy the encoding.
- **body copy in cards and list rows** (`.t`, `.li`, `.chip`, `.cap`) — a different job.

**The alternate.** `--tz-dek-alt` is Fraunces. A template opts in with `class="tz-dek alt"`, which restores
the serif at serif-appropriate settings (26px / 1.25 / normal tracking / `--ink-soft`) — B1's tight tracking
is wrong on a high-contrast serif and must not carry over.

**Cost, stated:** four templates whose sub was **italic Fraunces** (`gap-rows`, `gap-rows-b`,
`isotype-unit-array`, `kleon-node-map`) lose that italic, because Inter has none. If the italic was doing
real work in any of them, that one takes `.tz-dek alt` rather than a new rule.

## Quote card = serif editorial (2026-08-11)
The quote archetype was rebuilt: a whole block of rounded Shantell + double-underline read plain/AI-slop. Now **Fraunces** (expressive display serif, self-hosted, `WONK`/`SOFT` axes on) + an oversized quote mark + the key word (`#hot`) **hand-circled once** (no double underline). Eyebrow/byline are warm gray that clears WCAG AA. Fraunces is in the font set + audit allowlist. Rejected alternates kept as `_drafts/quote-display` (Bricolage statement) and `_drafts/quote-note` (Fraunces-italic legal-pad note) if we want them as modes later. **Lesson (standing):** big body text needs a display face with character (serif or Bricolage), never a rounded sans in bulk.

## THE FIGURE OWNS THE ROOM (Simi's ruling, 2026-08-30) — three laws, two of them enforced

Ruled after the India/Silicon Valley set. All three are **hard** and two are now machine-checked.
The third cannot be, and that is stated rather than pretended.

### 1 · FIGURE COPY BAN — no body text under a figure embedded in a piece
A figure that sits inside an essay carries **no caption and no source paragraph**. The prose is
already on the page; a caption under the picture restates it and the picture stops doing work.
Simi's words: *"that's just repetitive from the piece. The visual's intention is to show what the
text cannot tell. The visual needs to own the room."*

- **Declare it:** `<div class="tz-canvas" data-embedded="essay">`. That turns on the hard check
  `figure-copy-ban`, which fails any `.cap` / `.src` / `.dek` / `.sub` block on the canvas.
- **Scope, and this is the part that matters.** The ban is for figures that travel WITH the prose.
  A figure that travels ALONE — an S3 share card, anything screenshot out of context — still needs
  its caption, because there is no prose beside it to carry the argument. Do not read this ban as
  register-wide until Simi says so.
- **Sourcing does not disappear, it moves.** Grounding is not negotiable, so when a figure carries a
  number and the source paragraph is banned, the source goes into the essay's figure credit line
  beside the image. A standalone card keeps its source ON the card. **Never drop a source to satisfy
  this law** — relocate it.

### 2 · THE PICTURE-HEADLINE LAW IS NOW MECHANICAL
The law itself is unchanged and dates to 2026-08-10 (see the log below): the headline states the
specific FINDING, names the entity, plain words, never a device-name, **never a vague metaphor**.

**It is restated here because it was violated on 2026-08-29 while scoring 100/100.** The headline
"the comparison was rigged before it started" carries no entity and no number and is pure metaphor.
A written rule that cannot fail is a preference, so the law now has teeth:

- **Declare it:** `data-finding="pichai,google"` on the canvas — the entity and/or the number that
  makes this headline specific. The hard check `picture-headline-specificity` fails when the
  attribute is absent, and fails again when the headline text does not actually contain every
  declared token. You cannot declare a finding and then write around it.
- Templates (`templates/`) are exempt: their headlines are demo scaffolding, not findings.
- **What the check cannot do** is judge whether a headline that names an entity is also *clear*.
  That stays a read-it-aloud test: read the headline alone, with the picture covered, and you must
  know exactly what the picture proves. If you need the image to understand the headline, or the
  headline to understand the image, they have not gelled. Treat it like a hook.

### 3 · NOT EVERY FIGURE IS A METAPHOR — vary the TYPE, not just the subject
A run of visuals for one piece must not be a run of conceptual metaphor diagrams. Ladders, doors,
funnels and floors are one family, and shipping five of them reads as decoration with different
props. Before building a set, spread it across **type**: quantity (ISOTYPE unit array), rank
(ranked bars / league table), composition (part-of-whole), matrix (the empty-cell finding),
specimen, timeline, table. The scraped library is the inventory to shop from —
`Reference Library/Craft Studies/Infographic Bible/Infographic-Bible_Intake-Decode_v1.json`,
`variants_proposed` (19) and `studio_feed.templates_to_build`.
**Rule of thumb: if a piece has real numbers in it and every figure you made is a drawing of an
idea, you skipped the data.**

### 4 · NO EYEBROW. None. (Simi's ruling, restated 2026-08-30)
No eyebrow text on a figure. Not shortened, not lowercased, not "just for orientation."

The canon already said this — "eyebrows and display italic are DOCUMENT-only, never on cards", with her
own test: *delete the eyebrow, and if you can still tell which section you are in, it was slop.* On a
figure whose headline names the entity, you always can, so the eyebrow is always slop. **Enforced by the
hard `no-eyebrow` check**, which matches `.eyebrow`, `.eye` and `[data-eyebrow]`. Templates are exempt
and carry the debt; a card template with an `.eye` is already violating and should lose it when touched.

## THE ENFORCEMENT REGISTER — what fires, and what does not

**Why this exists.** Between 2026-08-29 and 2026-08-30, four of Simi's standing rulings were violated in
a single set of visuals, and **every one of them was already written down**: the picture-headline law
(ruled 2026-08-10), the eyebrow ban, the caption ban, and vary-the-type. All five figures scored 100/100
while breaking them. Her words: *"you don't do this whenever we generate in the future because I've told
you this before."*

The lesson is not "read more carefully." It is that **a score of 100 was being read as "she will be
happy" when it only ever meant "nothing I test for is broken."** So the register below states, for every
standing ruling, which check enforces it — and where nothing does, it says so out loud. `audit.mjs` now
prints the UNENFORCED rows at the end of **every** run, pass or fail, so a session cannot see a green
score without also seeing what green does not cover.

| Simi's ruling | Enforced by | Since |
|---|---|---|
| Headline states the specific finding, names the entity, never a vague metaphor | `picture-headline-specificity` (hard, declare-then-enforce via `data-finding`) | 2026-08-30 |
| No eyebrow text | `no-eyebrow` (hard) | 2026-08-30 |
| No caption or source block under an essay-embedded figure | `figure-copy-ban` (hard, via `data-embedded="essay"`) | 2026-08-30 |
| Banned typefaces (Inter, Space Grotesk) | `font-allowlist` (hard) | 2026-08-2x |
| No em dash, no emoji, deny-replace ≤1 | `anti-ai-language-gate` + `no-emoji` (hard) | standing |
| Accent must beat the ground on value | `accent-salience` | standing |
| Text ≥15px | `font-floor` (hard) | standing |
| Marker mode takes no accented characters | `marker-no-accents` (hard) | 2026-08-25 |
| ISOTYPE: repeat never scale, key, stated rounding | declared checks via `data-quantity` | standing |
| Venn lens stays empty, named from outside | `lens-empty` / `lens-caption` (hard) | 2026-08-20 |
| **Headline is CLEAR, and headline + image GEL** | **NOTHING. Read it aloud with the picture covered.** | — |
| **Type variety across a set (not five metaphors)** | **NOTHING. Plan the set before building one.** | — |
| **The figure READS rather than merely not-being-broken** | **NOTHING. Open the PNG.** | — |
| **Dead space by distribution, not extent** | **NOTHING. `dead-space` is fooled by a footer.** | — |
| **Every number real and sourced** | **NOTHING, and nothing ever will.** | — |

**Adding a ruling is one row plus a check.** If a new ruling cannot be checked, it still gets a row, in
bold, and a line in the `audit.mjs` blind-spot block. **A ruling that appears in neither place will be
broken again**, and the evidence for that is this whole section.

## CHROME NEVER PAINTS THE @page MARGIN BAND (measured 2026-08-30)

A tinted reading document is not reachable with `@page` margins. This was measured, not assumed, after
two failed attempts on the India/Silicon Valley print build.

**The probe:** `html{background:#f5f0e6}`, `@page{size:Letter;margin:0.9in 1.2in}`, rendered through
`scripts/pdf.mjs` with `printBackground:true`. Page-2 corner pixel came back **(255,255,255)**, page-2
centre **(245,240,230)**. The canvas background paints the CONTENT box and nothing outside it.

**What also does not work, so nobody re-tries them:** a `body` background (clips identically), and a
`position:fixed` full-bleed layer with negative insets (Chrome clips fixed elements to the page content
box in print, so the negative insets buy nothing).

**The only route to a full-bleed ground is `@page{margin:0}` plus padding**, which gives correct
horizontal insets on every page but puts body text hard against the paper edge on every continuation
page, because block padding applies once to the flow rather than per page.

**The ruling: a long-form reading PDF has a WHITE ground and the FIGURES carry the register's colour.**
Each figure then reads as a panel set into the page, which is a better result than the half-painted page
anyway. Do not "fix" this by re-adding a page tint. It will half-work again, and it will look like a bug.
This is a print-only constraint; on-screen HTML documents keep `doc-modes.css` and its six grounds.

## Revision log
- 2026-08-30 — v0.x: **CHROME NEVER PAINTS THE @page MARGIN BAND (§ above).** Measured on the India/Silicon Valley print build after two failed attempts: page-2 corner (255,255,255) against centre (245,240,230). Neither a body background nor a fixed full-bleed layer changes it. Ruling: long-form reading PDFs get a white ground and the figures carry the colour. Generator kept at `scripts/build_print_pdf.py`, which reads prose from the markdown and anchors each figure to a sentence, so the build fails rather than silently relocating a figure.
- 2026-08-30 — v0.x: **THE ENFORCEMENT REGISTER + the `no-eyebrow` hard check**, after Simi pointed out this was the fourth repeat of a rule she had already given. Register above maps every standing ruling to its enforcing check and marks five as UNENFORCEABLE in bold. `audit.mjs` now prints those five at the end of **every** run, pass or fail, so a green score can never again be mistaken for compliance. `no-eyebrow` negative-tested (filter-tail 100 -> 55, naming `"the filter you can't see"`), then all four figures stripped, headlines moved up to reclaim the space, all back to 100/100 with the check green. **The root cause, recorded because it repeats: her rulings lived in prose spread across `design-rules.md`, `visuals.md`, `NEXT.md` and memory, and nothing read them at build time. Prose does not fire.**
- 2026-08-30 — v0.x: **THE FIGURE OWNS THE ROOM (§ above), Simi's ruling.** Three laws: the figure copy ban, the picture-headline law made mechanical, and the vary-the-type rule. **Two new hard checks in `audit.mjs`, both negative-tested before shipping**: `figure-copy-ban` (opt-in via `data-embedded="essay"`) and `picture-headline-specificity` (declare-then-enforce via `data-finding`, templates exempt). Confirmed firing: `filter-tail` drops 100 -> 55 with one hard fail naming the missing declaration; a canvas with a matching `data-finding` returns to 100. **The first version of both checks was a silent no-op that reported PASS**, and the reason is worth keeping: the `texts` collector in `audit.mjs` drops any element with an element child ("only leaf text"), so a headline containing `<br>` and a caption containing `<b>` were both invisible to it. Structural elements are now captured directly via `querySelector` into `out.headline` and `out.figureCopy`. **Never scan `texts` for a structural element.** Supersedes `visuals.md` §15 for essay-embedded figures only; §15 stands for standalone figures and is annotated there rather than deleted.
- 2026-08-25 — v0.x: **MARKER MODE — the third mode, `brand/marker.css`, face Walona Handraw.** One hand carries display, body and label; hierarchy is size and weight alone, because the family has no italic and no third weight. It earned a mode on CAPABILITY: it is the only hand here with a real lowercase that survives at 14px (monoline 0.9:1, hairline 1.10px at 16px, x-height 73% of cap), so it can hold a surface without a committee behind it. Wired into `audit.mjs` (mode detection on `.mk-canvas`, a one-name allowlist, and a **new hard `marker-no-accents` check**), `render.mjs`, a template at `templates/marker-note.html`, and the site (`--font-tz-marker` + a `.mk` scope). **The accent check is the important part**: Walona maps 40 accented characters to their bare letter with no missing-glyph box, and a mode that sets BODY copy is where names appear, so the failure is both silent and likely. It reads source text rather than the render, and was negative-tested (an accented sentence drops the template 100 -> 55, one hard fail, characters named). Also added: the dead-space law now follows the SURFACE for marker rather than the mode. Two craft corrections found by reading the PNG back, not by the gate — the first layout had a dead middle third that measured 91% fill, because fill-ratio reads top-to-bottom extent and a footer holds the bottom edge. **Distribution is not extent, and no current check sees it.**
- 2026-08-25 — v0.x: **THE BUY-CHECK — `scripts/typecheck.py`, a gate on any new typeface.** Six checks (family-naming splits, coverage including accents silently mapped to the bare letter, unicase by topology, real weight ladder by ink area, stroke contrast and the hairline in px, drawn-vs-flagged italics), exits 1 on a hard finding, `--emit-css` prints a corrected single-family `@font-face` block. Written after three faces in one day each carried a defect the vendor page did not mention. **Two of its tests were rewritten after the first version failed to reproduce known defects**, which is the reason the tool exists: cmap presence does NOT prove a diacritic is drawn (Casual Human maps Á to the glyph named A, so the accent is silently gone), and unicase cannot be detected from proportions because a hand face draws its capitals twice with natural variation — it has to be read from topology, `e` and `g` against `E` and `G`. Negative-tested both ways: fires on Casual Human (unicase + 40 bare accents), fires on Editorial Today (split family, Thin claiming 100 while weighing 300), stays quiet on the real lowercase. It also caught an error of mine — I had told Simi from a screenshot that Casual Human's Bold barely differs from its Regular; measured, it carries 1.53× the ink, a stronger step than Editorial Today's Bold at 1.34×. That claim is corrected wherever it was written. Law: § THE BUY-CHECK.
- 2026-08-25 — v0.x: **THE BODY SERIF — Editorial Today supersedes Fraunces on `--tz-body` and `--r-label`, on Simi's call ("swap it out, I like it way better"), scoped by her follow-up to BODY TEXT ONLY.** Her own licensed face (9 styles), installed to `~/Library/Fonts` and self-hosted as `assets/fonts/editorialtoday_*.woff2` with nine `@font-face` blocks in `fonts.css`. Display (Bricolage), the dek (Inter), `--tz-dek-alt` and the `handdrawn-quote` display serif were all deliberately NOT touched — the mandate was body. Added to the `sharp` / `handdrawn` / `tactile` allowlists in `audit.mjs`, to `KEEL_FAMS` in `datumqc.mjs` (a KEEL face in a DATUM artifact must fail, and that list is the only thing that catches it), and to the font-paint check in `pdf.mjs`. Fraunces kept everywhere it was: superseded, not deleted, so pre-swap artifacts still audit clean. **Three findings measured off the OTFs before wiring**: the vendor ships Thin/SemiBold/ExtraBold as separate families each declaring itself Regular, so `font-weight:600` against the vendor naming silently returns a faux-bolded Regular (fixed by re-declaring all nine under one family); Regular's hairline is 0.64px at 16px, sub-pixel on a 1× screen, which is why 15px is the floor; and the face called Thin carries the ink of a 300 and is declared 300 here. No style has an ellipsis glyph. Full template sweep re-audited after the swap. Specimen: `brand/editorialtoday_specimen.html`.
- 2026-08-25 — v0.x: **THE HAND — Casual Human replaces Shantell Sans on hand-drawn titles and becomes the studio's handwriting source of truth.** Simi's own licensed face (TomatStudio), installed to `~/Library/Fonts` and self-hosted as `assets/fonts/casualhuman_{regular,bold}.woff2` + two `@font-face` blocks in `fonts.css`. New tokens `--hd-hand` (handdrawn.css) and `--tz-hand` (tactile.css); `.hd-title` now reads the token with Shantell Sans as fallback, so a template opts out with one inline override rather than a font-family edit. Added to the `handdrawn` and `tactile` allowlists in `audit.mjs` so it passes `font-allowlist` instead of tripping `font-loaded` as a silent fallback. **Two limits measured off the OTFs before any of this was wired**: the face is unicase (lowercase renders as small caps) and carries no diacritics at all (Á É Í Ñ Ó Ü render bare, silently). That is why the swap is scoped to titles and labels, why Caveat keeps the sentence-case margin note, and why Shantell Sans keeps hand-drawn body copy. All 6 hand-drawn templates re-audited after the change: 100/100, 0 hard, 0 soft. Renders read back at `outputs/_casualhuman-test-annotated/` and `outputs/_casualhuman-test-unitgrid/`. Specimen: `brand/casualhuman_specimen.html` (all six doc modes, fonts embedded). OTF masters + vendor readme kept beside the woff2 in `assets/fonts/`.
- 2026-08-20 — v0.x: **`opacity` BANNED as a dimming mechanism for text, all modes.** New hard check `no-opacity-dimming` in `audit.mjs`, plus effective-opacity collection (an element's opacity times every ancestor's). Negative-tested before shipping: re-adding `opacity:.72` to c3 drops it to 55/100 with 1 hard fail, so the gate is proven to fire rather than assumed to. Swept all 33 tactile templates plus the hand-drawn and forest/graphite sets; one genuine violation found (`handdrawn-ladder`, inline `opacity:.82/.95` on bar labels) and fixed with `color-mix` against each bar's own fill. Also fixed a real parser bug the sweep exposed: the `rgb()` helper mis-read `color(srgb 0.848 …)` as `rgb(1,1,1)`. Pre-existing unrelated soft fails left alone and logged: `tactile-stat` still trips the butter-on-cream value problem, which is the open VE1b cream-register rebuild, not this change.
- 2026-08-20 — v0.x: **the DEK moves from Fraunces to Inter, register-wide.** Simi rejected the serif under the bolded headline. New `.tz-dek` class + `--tz-dek` / `--tz-dek-alt` tokens in `tactile.css`, so the spec lives in ONE place instead of being re-declared per template. Applied to all 7 tactile templates that carry a dek (c10-inverted-u, c7-walk-away-line, c3-dashed-doomed-path, gap-rows, gap-rows-b, isotype-unit-array, kleon-node-map). Eyebrows (`.eye`), in-figure italic annotations and card body copy are explicitly NOT in scope. Diagnosis that produced the spec: the corporate feeling came from the SETTINGS (24px / 1.32 / soft grey / deferential), not from Inter — proved by a third option that kept Inter, went smaller and airier, and read as the most corporate of the set. Specimens kept at `_drafts/dek-specimen.html` and `_drafts/dek-specimen-2.html`.
- 2026-08-07 — v0: seeded from KEEL v1. Poster scale set (title 76–98px, body 21–28px).
- 2026-08-10 — v0.2: added **hand-drawn mode** (`handdrawn.css`) as a second mode alongside sharp KEEL, per Simi. Self-hosted Shantell Sans + Caveat; vendored rough.js; two archetypes; `render.mjs` extended for variable canvas size (newsletter). Proofs: "Your Year in Weeks" unit grid + "Where AI breaks trust" annotated diagram.
- 2026-08-10 — v0.3: **6 hand-drawn archetypes** now — unit-grid, annotated, **timeline** (progression), **escalating-bars** (things that get worse), **struck-list** (what was lost, hand strike-through), **quote card** (marker pull-quote). Built + populated from the "Gen Z Loneliness" production script (Notion). Fixed a font-timing bug: measure rough-annotation positions inside `document.fonts.ready` so strikes/underlines/rings land correctly. All 6 use grounding gate (data marked [VERIFY]).
- 2026-08-10 — v0.4: **AUDIT ENGINE** (`scripts/audit.mjs`) replaces the old pass/fail check as the QA gate. Mode-aware design linter enforcing `references/visual-principles.md` (Tufte / Urban / Munroe / Harris + fundamentals): canvas/margins, overflow+clipping (hard), spacing scale + dead-space, font allowlist + font-loaded (hard, catches silent fallback) + 15px floor, WCAG contrast, one-candy, anti-slop, gradient budget. `npm run audit`. Packaged as the skill `simi-infographic-studio` (Reference Library/Skills/). Known WIP finding: hand-drawn register labels on candy bars flag sub-AA contrast.
- 2026-08-10 — **PICTURE-HEADLINE LAW** (Simi's ruling; enforcing home is here, referenced from `title-factory` R7). Every infographic headline states the specific FINDING the image proves, naming the entity and the point, in plain words. Never the device-name ("two ladders" is a device, not a finding), never a vague metaphor, no fluff. Read the headline alone and you must know exactly what the picture proves. Typography: the headline is the loudest element (Bricolage 800, top-anchored, high-contrast ink), read before any label. Precedent that produced the rule: the two-ladders hero headline moved from "two ladders, one building" (device-name, refused as vague) to "the ceo runs it. someone else owns it." (the finding). Eyebrow carries the entity/orientation ("who's above the ceo of google"), the headline carries the point.
