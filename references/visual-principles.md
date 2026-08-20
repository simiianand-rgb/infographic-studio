# Visual Principles — the laws the audit enforces

> How the people famous for explanatory visuals actually think, distilled into laws, each mapped to a concrete check in `scripts/audit.mjs`. This is the *why* under the linter. Work in progress: add a principle, add its check.

## The masters, in one line each
- **Edward Tufte** — maximize the data-ink ratio: every drop of ink should carry information. Erase chartjunk. Label directly, never with a legend. Small multiples. Integrate word and image.
- **Tim Urban (Wait But Why)** — the graphic *is* the argument, not decoration (strip it and the data should survive). One unit tiled to scale until magnitude is *felt*. Crude but intentional. Name and personify. Put the joke in the drawing.
- **Randall Munroe (xkcd)** — one idea per graphic. The label is the payoff. Hand-drawn lowers the reader's guard.
- **Johnny Harris / Cleo Abram** — one anchor visual, a visual spine carried across the whole piece, show before you tell.
- **Design fundamentals** — a consistent spacing scale, a tight type hierarchy, alignment to a grid, generous safe margins, and contrast high enough to read.

## The laws → checks

| # | Law | Source | Audit check |
|---|---|---|---|
| 1 | **One idea per graphic.** If it needs two headlines, it is two graphics. | Munroe, Urban | `hierarchy` (one dominant title; ≤2 accent words) |
| 2 | **The graphic is the argument.** No decoration that carries no information. | Tufte, Urban | `density` / `chartjunk` (decoration vs info; gradient/shadow budget) |
| 3 | **Fill the frame, no dead space.** Content earns the whole canvas. | craft | `dead-space` (content extent vs canvas) |
| 4 | **Safe margins.** Nothing important hugs the edge; nothing clips. | fundamentals | `safe-margin`, `overflow` (hard) |
| 5 | **One spacing scale.** Gaps are multiples of one base unit, not ad hoc. | fundamentals | `spacing-scale` (distinct gap values) |
| 6 | **Tight type hierarchy.** A few deliberate sizes, not twenty. | fundamentals, Munroe | `type-scale` (distinct font sizes) |
| 7 | **Approved fonts only, and they must actually load.** A fallback font is a silent failure. | fundamentals | `font-allowlist` + `font-loaded` (hard) |
| 8 | **Legible.** Body text clears a size floor and a contrast floor. Text sitting on a colored shape must get that color as a real **DOM background** (draw only the hand-drawn *border* in SVG on top), so contrast is both measurable and robust. | fundamentals, WCAG | `font-floor` (≥15px, hard), `contrast` (AA) |
| 9 | **One bold move per composition.** One loud thing; silence around it. | KEEL, Harris | `one-candy` (sharp: one accent per poster) |
| 10 | **Direct labeling.** Point at the thing; do not make a legend the reader decodes. | Tufte | (advisory; leader-line callouts in hand-drawn mode) |
| 11 | **Persistent identity.** Footer/wordmark always present, inside the margin. | brand | `footer-present`, `footer-in-margin` |
| 12 | **Anti-slop.** No emoji, no monospace labels, no drop-shadow soup. | KEEL | `no-emoji`, `no-monospace`, `no-box-shadow` (hard/soft) |
| 13 | **Grounding.** Every number real or `[VERIFY]`; drawn characters read as illustration. | SIMI OS | manual gate (copy pass), not auto |
| 14 | **An accent must beat the GROUND on value, not only on hue.** A perfectly chosen hue at low value contrast always reads soft. The same pigment can be invisible or near-maximal depending only on what it sits on. | measured, `visuals.md` §13 | `accent-salience` (≥3:1, soft) |

### Note on law 14

Added 2026-08-19. This is the law that had **no check** for the first two weeks of the studio, which is
exactly why the 2026-08-11 hero batch passed every gate and still looked soft: the pastel accent sat
within ~15% lightness of the cream and nothing in the linter cared.

**Threshold 3:1 is WCAG 1.4.11 non-text contrast**, the published standard for graphical objects, so it
is anchored rather than invented. **Scope is non-text accent surfaces only** — highlight fills, accent
card fills, and hand-drawn mark strokes — because text legibility is already covered by `contrast` and
double-penalising the same element would distort the score. Marks drawn in the ink colour are structure,
not accent, and are excluded.

Calibration (see `visuals.md` §13 for the full table):

| Surface | Ratio | Verdict |
|---|---|---|
| butter `#f6e3a2` on charcoal | 11.52:1 | pass |
| baby pink `#f6bcd2` on charcoal | 9.15:1 | pass |
| periwinkle `#aab4f6` on cream | 1.75:1 | **fail** |
| baby pink `#f6bcd2` on cream | 1.42:1 | **fail** |

The cream failures are correct and expected. They are the open work in task **VE1b**, not a bug in the check.

## Severity model
- **hard** — a real defect that breaks the piece (overflow/clipping, font not loaded, sub-15px text, wrong canvas size, emoji). Caps the score below the pass band.
- **soft** — a craft miss (dead space, inconsistent spacing, low contrast, too many type sizes). Deducts points.
- **info** — a signal to look, not a fail (density, alignment spread).

The pass gate is **≥95 with zero hard fails** — the same bar Tim Urban's QA and KEEL both hold: it does not reach the human until it clears.
