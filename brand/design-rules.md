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

## Two modes
The engine now has two modes, chosen per piece:
- **Sharp mode (KEEL posters)** — `brand/tokens.css` + `brand/infographic.css`, fixed 1080×1350. For authority/business pieces. Rules above.
- **Hand-drawn mode (WBW-inspired explainer)** — `brand/tokens.css` + `brand/handdrawn.css`, white background, **handwriting type** (Shantell Sans display + Caveat marker annotations), **rough.js** wobble for diagrams/arrows, variable size/aspect (**newsletter-native**). For explainer/story pieces and inline newsletter graphics. Archetypes: `handdrawn-unit-grid` (the "one unit tiled to scale" mechanic), `handdrawn-annotated` (central object + marker callouts). Reverse-engineered from `Reference Library/Craft Studies/Tim Urban/Reference_Tim-Urban-Graphics-System_v1.md`. Same grounding gate: real or `[VERIFY]` counts only; drawn characters read as illustration, never fabricated data.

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

## Revision log
- 2026-08-20 — v0.x: **`opacity` BANNED as a dimming mechanism for text, all modes.** New hard check `no-opacity-dimming` in `audit.mjs`, plus effective-opacity collection (an element's opacity times every ancestor's). Negative-tested before shipping: re-adding `opacity:.72` to c3 drops it to 55/100 with 1 hard fail, so the gate is proven to fire rather than assumed to. Swept all 33 tactile templates plus the hand-drawn and forest/graphite sets; one genuine violation found (`handdrawn-ladder`, inline `opacity:.82/.95` on bar labels) and fixed with `color-mix` against each bar's own fill. Also fixed a real parser bug the sweep exposed: the `rgb()` helper mis-read `color(srgb 0.848 …)` as `rgb(1,1,1)`. Pre-existing unrelated soft fails left alone and logged: `tactile-stat` still trips the butter-on-cream value problem, which is the open VE1b cream-register rebuild, not this change.
- 2026-08-20 — v0.x: **the DEK moves from Fraunces to Inter, register-wide.** Simi rejected the serif under the bolded headline. New `.tz-dek` class + `--tz-dek` / `--tz-dek-alt` tokens in `tactile.css`, so the spec lives in ONE place instead of being re-declared per template. Applied to all 7 tactile templates that carry a dek (c10-inverted-u, c7-walk-away-line, c3-dashed-doomed-path, gap-rows, gap-rows-b, isotype-unit-array, kleon-node-map). Eyebrows (`.eye`), in-figure italic annotations and card body copy are explicitly NOT in scope. Diagnosis that produced the spec: the corporate feeling came from the SETTINGS (24px / 1.32 / soft grey / deferential), not from Inter — proved by a third option that kept Inter, went smaller and airier, and read as the most corporate of the set. Specimens kept at `_drafts/dek-specimen.html` and `_drafts/dek-specimen-2.html`.
- 2026-08-07 — v0: seeded from KEEL v1. Poster scale set (title 76–98px, body 21–28px).
- 2026-08-10 — v0.2: added **hand-drawn mode** (`handdrawn.css`) as a second mode alongside sharp KEEL, per Simi. Self-hosted Shantell Sans + Caveat; vendored rough.js; two archetypes; `render.mjs` extended for variable canvas size (newsletter). Proofs: "Your Year in Weeks" unit grid + "Where AI breaks trust" annotated diagram.
- 2026-08-10 — v0.3: **6 hand-drawn archetypes** now — unit-grid, annotated, **timeline** (progression), **escalating-bars** (things that get worse), **struck-list** (what was lost, hand strike-through), **quote card** (marker pull-quote). Built + populated from the "Gen Z Loneliness" production script (Notion). Fixed a font-timing bug: measure rough-annotation positions inside `document.fonts.ready` so strikes/underlines/rings land correctly. All 6 use grounding gate (data marked [VERIFY]).
- 2026-08-10 — v0.4: **AUDIT ENGINE** (`scripts/audit.mjs`) replaces the old pass/fail check as the QA gate. Mode-aware design linter enforcing `references/visual-principles.md` (Tufte / Urban / Munroe / Harris + fundamentals): canvas/margins, overflow+clipping (hard), spacing scale + dead-space, font allowlist + font-loaded (hard, catches silent fallback) + 15px floor, WCAG contrast, one-candy, anti-slop, gradient budget. `npm run audit`. Packaged as the skill `simi-infographic-studio` (Reference Library/Skills/). Known WIP finding: hand-drawn register labels on candy bars flag sub-AA contrast.
