# Simi Visual Brand Bible — the locked color + mark system (engine source of truth)

> The operational rules the engine reads. Decisions locked by Simi 2026-08-12 after a color-science + Ruben Hassid audit. Fuller rationale: `../Visual-Engine-Spec_v1.md`, `../Character-and-Color_Reference_v1.md`, and `Reference Library/Craft Studies/Ruben Hasid/`. This file is the short, enforced version.

## The core principle (from the Ruben teardown)
**Recognition comes from invariance.** Ruben Hassid's feed is unmistakable because the system NEVER changes by topic (same inks, same riso, same recurring starburst on every cover). A brand earning its face wins by refusing to vary. So we separate **INVARIANTS** (never change = the recognition asset) from a light **VARIABLE** layer.

## INVARIANTS — on every graphic, always
- **Ground:** warm cream `#f5f0e6` + riso grain overlay. Never flat `#ffffff`.
- **Ink:** warm near-black `#211f1b`. This + bold type is the CONTRAST engine that does the scroll-STOP job (the palette is low-arousal by design, so the ink and type carry attention, not saturated color).
- **Type:** **Bricolage Grotesque 800** (display) + **Fraunces** (serif body / quote / byline). Caveat = marginalia annotations only. No generic marker fonts.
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
Handwriting is the **annotation layer, not the type** (body stays Bricolage/Fraunces). Three levels, all kept as options until Simi picks a default:
1. **clean** — highlight mark + Fraunces byline only.
2. **handwritten (light)** — + Caveat script signature + one handwritten margin aside + loose hand underline ("a smart friend marked it up"). Likely default.
3. **handwritten + frame + doodle (full)** — + a hand-torn rough border + a hand asterisk (zine/scrapbook). Occasional, not every piece.
Demos: `_drafts/human-a.html` (light), `_drafts/human-b.html` (full); renders in `outputs/_hu-*`. To wire: a `humanization` option (off/light/full) per piece.

## Status
Color + mark system = **LOCKED (2026-08-12)**. Humanization dial = 3 levels kept, default TBD.
Tactile archetypes live in `templates/tactile-*` (quote · numbered · stat · comparison · timeline), light + dark via the `.dark` class. Old cool-candy `sharp` archetypes (numbered-list/comparison/steps/stat) still pending migration to this system. Open follow-ons (not blocking): confirm the 14-pillar → 3-family map is complete; apply the system across the archetypes (re-skin); the fuller taxonomy of visual TYPES lives in `../Visual-Engine-Spec_v1.md`.
