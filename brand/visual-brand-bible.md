# Simi Visual Brand Bible — the locked color + mark system (engine source of truth)

> The operational rules the engine reads. Decisions locked by Simi 2026-08-12 after a color-science + Ruben Hassid audit. Fuller rationale: `../Visual-Doctrine_v1.md`, `../Character-and-Color_Reference_v1.md`, and `Reference Library/Craft Studies/Ruben Hasid/`. This file is the short, enforced version.

## The core principle (from the Ruben teardown)
**Recognition comes from invariance.** Ruben Hassid's feed is unmistakable because the system NEVER changes by topic (same inks, same riso, same recurring starburst on every cover). A brand earning its face wins by refusing to vary. So we separate **INVARIANTS** (never change = the recognition asset) from a light **VARIABLE** layer.

## INVARIANTS — on every graphic, always
- **Ground:** warm cream `#f5f0e6` + riso grain overlay. Never flat `#ffffff`.
- **Ink:** warm near-black `#211f1b`. This + bold type is the CONTRAST engine that does the scroll-STOP job (the palette is low-arousal by design, so the ink and type carry attention, not saturated color).
- **Type:** **Bricolage Grotesque 800** (display) + **Editorial Today** (serif body / quote / byline, Simi's own licensed face — **superseded Fraunces 2026-08-25**, body role only) + **Casual Human** (the hand). Caveat = marginalia annotations only. No generic marker fonts.
- **The MARK (the logo motif):** the **highlight** — a marker highlight block behind the key word + a loose hand-drawn underline (rough.js). This is the one recurring mark, carried straight from the website. It appears on the key object of every graphic. (Locked shape; see the color note below.)

## VARIABLE — the one light-touch layer (Hybrid model)
The **mark SHAPE is constant; its COLOR shifts by pillar** as gentle wayfinding. The recognition is carried by the shape + medium; the hue is a secondary signal.
- **Default / house color = PERIWINKLE `#aab4f6`** (deeper line `#5b66c4`). Use for brand/cross-pillar/tech pieces. When in doubt, periwinkle.
- **Pillar → highlight color (≤3 families; more than this stops being a code and becomes noise — working-memory limit):**
  | Family | Highlight | Deeper line/underline | Pillars |
  |---|---|---|---|
  | **Periwinkle** (default) | `#aab4f6` | `#5b66c4` | tech · AI · ideas · systems/infrastructure (home 11) |
  | **Pink** | `#f6bcd2` | `#d17aa0` | culture · the personal · proof/receipts |
  | **Butter** | `#f6e3a2` | `#bd8f2e` | money · career · opportunity |

## Hard rules (do-not)
- **NO EYEBROW LABEL ON A CARD. Banned 2026-08-19 (Simi), scoped 2026-08-19 (Simi, option c).**
  **Scope:** banned on every single-frame artifact, which is all of KEEL's surfaces. It remains legal in a
  multi-section DOCUMENT, where it supplies the category the heading withholds rather than restating it.
  The permission is data, per family, in `Infographic-Bible_Surfaces_v1.json`. The test: delete it, and if
  you can still tell which section you are in, it was slop. The wide-tracked uppercase grotesk kicker above a
  headline (`letter-spacing:.2em; text-transform:uppercase`) is **the single most overused AI and
  SaaS-template signature there is.** It reads as machine-set no matter how good the rest of the card is.
  Simi's words: "that eyebrow font looks really AI gibberish, and it's not needed." Removed from
  `tactile-quote` and `tactile-numbered`. It was also redundant — it restated the headline.
  **Corollary:** no byline inside the card either. The footer already says who made it.
  **Consequence:** less furniture means **bigger type**, not more air. Cutting the eyebrow and byline
  took the quote card from 84px to 116px and fill from 72% to 81%.
- **KEEP the handwritten margin note.** Caveat, 40–46px, slight varied tilt. Simi-approved. It is the
  humanising mark that survives; the typeset kicker is the one that dies.
- **No red / orange** as an accent — it's Ruben's/CT's color and reads as hustle/alarm; it breaks the "non-intimidating, not-sold-to" promise. (This is the biggest palette guardrail.)
- No flat white, no stock photos, no drop-shadow soup, no italic-in-heading, no monospace labels, no emoji.
- One accent per visual (von Restorff isolation — one distinct thing is remembered). Accent never colors body text; it marks the ONE key object via the highlight.
- Every number real or `[VERIFY]`. Every visual teaches or proves (napkin test).

## Why this palette (color psychology, one line each)
- **Cream** = parchment/human/timeless → lowers the guard. **Ink** = authority, but hand-drawn = *warm* authority.
- **Periwinkle** = blue (trust/competence) + violet (insight) = calm intelligence, the "thinking" color.
- **Pink** = warmth/care without red's aggression; confident femininity in male-coded space; disarming.
- **Butter** = optimism + gold/value; attention without alarm.
- Low-saturation pastels on cream = **low arousal + high warmth** = safe, unintimidating, a little playful — the color rendering of "too smart for the soft-girl internet, too human for the AI-bro internet." STOP power comes from ink + Bricolage 800 + the one mark, not from loud color.

## Humanization dial (3 levels kept — decision deferred, 2026-08-12)

> **Which hand (2026-08-25).** In KEEL the handwriting is still the annotation layer and the levels
> below are unchanged, but the FACE is now named: **Casual Human**, Simi's own licensed hand
> (`--tz-hand`). Caveat is not retired — it keeps every role below that needs lowercase, because
> Casual Human is unicase and carries no diacritics. Read the rule before using either:
> `design-rules.md` § THE HAND. Specimen: `casualhuman_specimen.html`.

Handwriting is the **annotation layer, not the type** (body stays Bricolage/Editorial Today). Three levels, all kept as options until Simi picks a default:
1. **clean** — highlight mark + Editorial Today byline only.
2. **handwritten (light)** — + Caveat script signature + one handwritten margin aside + loose hand underline ("a smart friend marked it up"). Likely default.
3. **handwritten + frame + doodle (full)** — + a hand-torn rough border + a hand asterisk (zine/scrapbook). Occasional, not every piece.
Demos: `_drafts/human-a.html` (light), `_drafts/human-b.html` (full); renders in `outputs/_hu-*`. To wire: a `humanization` option (off/light/full) per piece.

## THE VALUE LAW (added 2026-08-18, agnostic — applies to every visual, every mode)

**An accent must beat the ground on VALUE, not only on hue.** A perfectly chosen hue at low value contrast
always reads soft. Measured on the first hero batch: the pastel accent sat within ~15% lightness of the
cream ground and could not pop, and swapping between the three pastels changed nothing because the whole
tier shares that value. Contrarian Thinking's red works because it is saturated **and** dark: it beats the
ground on two channels at once.

Consequence to hold honestly: this palette is specified as "low arousal by design" (see the colour
psychology note above), which means **softness is the spec, not a defect.** Any future request for "bolder"
is a request to change the specification, not to fix an execution.

**Audit gap:** `scripts/audit.mjs` has a `contrast` check, but it only tests *text legibility* (WCAG AA).
**BUILT 2026-08-19 (VE2):** `accent-salience` now measures every non-text accent surface against the ground and soft-fails below 3:1 (WCAG 1.4.11 non-text contrast). The value law enforces itself.

**Live exception (2026-08-18):** hero ILLUSTRATIONS now run near-black ink on warm bone with **no accent
colour at all**, varied stroke weight, tighter crop. Scope is illustrations only. The three-pastel pillar
system below stays locked for templates, tokens and the site. Full rationale:
`../Visual-Doctrine_v1.md` and `Personal Website/03_DESIGN-REFERENCE/Simi_Thumbnail-Imagery-System_v1.md`
(REVISION section).

### THE GROUND-FLIP COROLLARY (2026-08-19) — measured, and it changes where the pastels work

Value contrast **inverts with the ground**. Measured contrast ratios:

| Accent | on cream `#f5f0e6` | on charcoal `#292826` |
|---|---|---|
| baby pink | 1.42:1 | **9.15:1** |
| butter | 1.13:1 | **11.52:1** |
| periwinkle | 1.75:1 | **7.41:1** |
| oxblood (dark red) | 9.03:1 | **1.44:1** |

**The pastels are not weak pigments. They were weak ON CREAM.** On the dark ground they run 7–11.5:1,
near bone's 13.02:1. So the dark (`.tz-canvas.dark`) register carries the **full locked pillar palette at
strength** — pop and warmth with the red ban untouched. Note also that **dark reds are the worst choice on
dark ground**, which independently reinforces the no-red rule for this register.

**Standing rule: never carry an accent decision across a ground change without re-measuring.**

### REGISTER ARCHITECTURE — LOCKED 2026-08-19 (VE1)

**Two registers, not one.** The invariant is **type + hand + mark**, never the ground:

> Bricolage Grotesque 800 · Fraunces · the hand-drawn stroke (rough.js / `kleon-marks.js`) · the highlight mark.

Rationale: Kleon and Ruben Hassid make the *ground* invariant; Tim Urban runs two grounds and stays
instantly recognisable because his invariant is the **hand**. Two grounds only cost recognition if the
ground was the signature. Here it is not.

- **DARK register** — near-black ground, pastel accents at full strength (7–11.5:1). Built and working:
  the five `kleon-*` templates, plus the INK illustration register.
- **CREAM register** — warm cream ground. **REBUILT 2026-08-19 (VE1b).** See the law below.

### THE CREAM REGISTER LAW (VE1b, 2026-08-19)

> **Colour lives in FILLS. Ink carries LINES.**

**Why deepening the pigments was rejected.** To clear 3:1 on cream each pillar hue has to go so dark it
stops being itself. Measured:

| Family | Darkest that still reads as itself | Ratio | Verdict |
|---|---|---|---|
| Periwinkle | `#5b66c4` | 4.46:1 | survives |
| Pink | `#b8547f` | 4.01:1 | now deep rose, not baby pink |
| **Butter** | `#9a7220` | 3.85:1 | **bronze, not butter** |

Yellow's luminance is inherently high, so **butter physically cannot carry salience on cream**. Deepening
the tier costs the butter pillar entirely and most of pink. Not worth it for a three-family colour code.

**The rule instead:**
1. **Accent FILLS keep the pastel** (`--pink` / `--peri` / `--butter`) for warmth and pillar wayfinding,
   and carry a **hand-drawn INK keyline** around them. The block reads as a shape because its **edge**
   has the value (ink on cream = 14.48:1), not its interior. This is how riso and sticker design work.
   `kleonMarks().box(el, 7, {stroke:'#211f1b', strokeWidth: 7})`
2. **LINE marks are INK**, never pastel. A line has no interior to key, so it must carry its own value,
   and no pastel can on cream.
3. **The keyline IS the mark. Never run a keyline AND an underline** — two strokes under one word is
   clutter. One bold move per composition (`visual-principles.md` law 9).
4. **Keylined highlights force looser leading.** Line-height must be ≥1.2, not the old 1.0–1.04, or the
   keyline's top edge strikes through the line above. This bit twice before it was written down.

Enforced by `accent-salience` in `audit.mjs`, which credits a fill whose bounding box is surrounded by a
high-contrast stroke. Live in `templates/tactile-quote.html` and `tactile-numbered.html`, both 100/100.

**Simi's stated preference (2026-08-19): DARK. "the charcoal just stands out more than the light
version, but I do think we should still have the light variant for sure."** Not yet a locked activation
rule (that is VE1c), but it is the standing tie-breaker: when the surface does not clearly dictate,
default dark.

**THE WEAVING RULE (2026-08-19).** One device per FRAME. Multiple devices per PIECE. Never the same
device twice in a row. Inside a frame: one dominant device plus at most one supporting annotation
(law 9, one bold move). Across a piece: deliberately vary. This resolves "mixing variants is how you
stand out" against the one-bold-move constraint — **the weave happens across the piece, not inside one
card** — and it is the specific rule that stops a carousel reading as a template.

**The activation rule is DEFERRED, not decided.** Which register fires on which surface is not locked.
Working hypothesis only: dark for anything landing in someone else's feed, cream for anything landing
inside Simi's own page. **Do not improvise this per-post** — the failure mode of two registers is not
having two looks, it is choosing between them by feel. The rule gets written once the cream register is
rebuilt and can be judged fairly.

Full analysis, the four craft rules (stroke-to-stem matching, seed+roughness variance, rotation variance,
curve overshoot with a padY cap) and the playfulness levers: `../visuals.md` §13.

## Status
Color + mark system = **LOCKED (2026-08-12)**. Humanization dial = 3 levels kept, default TBD.
Tactile archetypes live in `templates/tactile-*` (quote · numbered · stat · comparison · timeline), light + dark via the `.dark` class. Old cool-candy `sharp` archetypes (numbered-list/comparison/steps/stat) still pending migration to this system. Open follow-ons (not blocking): confirm the 14-pillar → 3-family map is complete; apply the system across the archetypes (re-skin); the fuller taxonomy of visual TYPES lives in `../Visual-Doctrine_v1.md`.
