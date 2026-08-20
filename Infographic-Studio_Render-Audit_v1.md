# Render audit — the back catalogue against the 25-intent catalogue

**VE3.** Every render in `outputs/` classified against the intent catalogue in `visuals.md` §1.
Run 2026-08-19. Method: archetype identified from each render's HTML twin (`<title>` + canvas class),
not from the folder name. Counts are exhaustive, not sampled.

**Scope note.** This audits Producer B only. Producer A's illustrations live in `hero-sketches/` and are
already inventoried in `visuals.md` §12.

---

## The headline numbers

| | Count |
|---|---|
| PNG renders in `outputs/` | **111** |
| Output folders | 72 |
| Distinct **archetypes** (composition logic) | **14** |
| Distinct **intents** with solid coverage | **9** |
| Intents with partial coverage found only in the back catalogue | **4** |
| Intents with zero Producer-B artefact | **12** |

`visuals.md` §12's claim of "9 of 25" is **confirmed** for solid coverage. The audit adds four partial
intents it did not count.

---

## Finding 1 — 46% of the entire back catalogue is one intent

| Intent | Archetype | Folders | Renders |
|---|---|---|---|
| **D4 stance / quote card** | quote card | 44 | **51** |
| C1 sequence | timeline | 5 | 9 |
| A1 contrast | comparison | 4 | 9 |
| D5 enumeration | numbered list, checklist | 5 | 7 |
| C1 sequence | ladder / escalating bars | 2 | 7 |
| B1 magnitude | stat card | 4 | 5 |
| A5 categorization | quadrant | 1 | 4 |
| B1 / B2 magnitude, proportion | unit grid | 1 | 4 |
| C2 process | steps | 1 | 3 |
| A2 elimination | struck list | 1 | 3 |
| C2 mechanism | annotated diagram | 1 | 3 |
| A2 / A3 elimination, reframe | struck pair | 1 | 3 |
| C3 decision | flowchart | 1 | 2 |
| C5 network | node map | 1 | 1 |

Fifty-one renders carry **the same 21-word quote**. Every texture study, every mark study, every pillar-colour
study used the quote card as its test fixture.

**This is not a defect in the past work** — a fixed fixture is the correct way to isolate a register variable.
It does mean the back catalogue is **register R&D, not intent coverage**, and VE3's hoped-for payoff
("you may already own recipes you're about to rebuild") is smaller than expected.

**Rule to carry forward:** a register experiment must run on a **rotating fixture set** — one text-heavy,
one data-bearing, one diagrammatic. A ground that flatters a quote card is not proven to survive a node map.

---

## Finding 2 — four orphaned archetypes worth promoting

These have working, audited renders, but their templates sit in the un-migrated `handdrawn-*` / sharp sets,
so `visuals.md` §12 never counted them. Each is a **migration**, not a design job.

| Archetype | Serves | Template today | Renders |
|---|---|---|---|
| `handdrawn-unit-grid` | **B1 magnitude · B2 proportion** | `templates/handdrawn-unit-grid.html` | `_hd-unit-grid` (4) |
| `handdrawn-ladder` | **C1 sequence** (escalation, distinct from timeline) | `templates/handdrawn-ladder.html` | `_hd-ladder` (5), `_var-ladder-editorial` (2) |
| `handdrawn-struck` | **A2 elimination** (multi-item, distinct from the pair) | `templates/handdrawn-struck.html` | `_hd-struck` (3) |
| `handdrawn-annotated` | **C2 mechanism** | `templates/handdrawn-annotated.html` | `_hd-annotated` (3) |

`B2 proportion` is the notable one: `visuals.md` §1 lists it as "studio `unit-grid` archetype exists, no
reference example." The archetype not only exists, it has rendered four times.

**All four pass the current rubric at 100/100, zero hard and zero soft fails** (verified 2026-08-19 against
`scripts/audit.mjs`). They are not merely old renders; they are audit-clean templates sitting unused.

**Promoting these four moves coverage from 9/25 to roughly 13/25 without designing anything new.**
That is the concrete VE3 payoff, and it should be folded into VE4 rather than VE7. The only work is
re-skinning them onto whatever register VE1 resolves to — the layout and the audit compliance are done.

---

## Finding 3 — a ground bake-off already ran, and it argues VE1

The 15 `_mode-*` folders are a **ground study** run 2026-08-11, one day before the KEEL v5 lock. The grounds,
read from `brand/handdrawn.css`:

**Light (13):** plain · grain · ruled · dotgrid · graph · editorial `#f5efe4` · highlighter · ink (cream) ·
legal · kraft `#d8c3a1` · aged · earth `#f5eddd` · jewel `#f3eee4`
**Dark (2):** chalk `#2c2f2c` · blueprint `#123a60`

Two things in that CSS matter for the deferred VE1 decision:

1. **On light ground the studio reached for red, twice, unprompted.** `.hd-canvas.ink` redefines its accent
   token as `--ink-pink:#9a3b2e`, a brick red. `.hd-canvas.legal` draws its margin rule in
   `rgba(190,60,55,.35)`, red again. When the engine was free to pick any accent on a light ground, it
   picked the one hue that has salience there — **the hue the brand bible now bans** as Ruben's/CT's.
2. **The one charcoal mode holds a pastel at full strength.** `_mode-chalk` carries the pink accent legibly
   on `#2c2f2c`, no red required.

That is the same conclusion the ground-flip corollary reaches by measurement, arrived at independently
from Simi's own artefacts eight days earlier.

**Caveat, stated plainly:** the `_mode-*` batch predates the type lock. Its body face is a marker script that
the bible has since demoted to annotation only, so **the batch is evidence about GROUND, not about type.**
Do not read a mode's overall appeal as a verdict on the current system.

---

## Finding 4 — the twelve intents with no artefact at all

A4 tradeoff · B3 distribution · B4 uncertainty · C4 structure · C6 trend · C7 threshold · C8 geography ·
C9 orientation · D1 relatability · D3 proof · D6 definition-by-example · D7 pattern-interrupt

Five of these (**B3, B4, C6, C7** plus **B2**, now partially covered) are the data-viz block VE5 owns.
The audit confirms VE5's framing: it is the single largest structural hole, and nothing in the back
catalogue touches it.

**D3 proof** deserves a note. The stat card was counted under B1, but a stat card asserting a number is not
the same intent as showing the artefact that proves it. D3 has no artefact and is arguably the cheapest
missing intent to build, since it is a screenshot frame rather than a chart.

---

## What this changes

1. **VE4 grows.** Add the four orphaned archetypes to the migration list. Coverage 9 → ~13 for migration cost.
2. **VE5 is confirmed as the priority build.** No back-catalogue relief; the data-viz block is genuinely empty.
3. **VE1 gains evidence.** Both the measured contrast table and the 2026-08-11 mode CSS point the same way.
   The decision stays Simi's and stays open.
4. **New standing rule.** Register experiments run on a rotating fixture set, never a single quote card.

## Open

- The `_mode-*` grounds have never been tested under the locked type system. If VE1 resolves toward a light
  ground, that retest is required before any accent decision.
- The two remaining `handdrawn-*` templates (`handdrawn-quote`, `handdrawn-timeline`) duplicate intents the
  `tactile-*` set already covers (D4, C1). Decide whether they retire or supersede, rather than migrating both.

## Log

- 2026-08-19 — created. 111 renders classified; 14 archetypes; 4 orphaned archetypes surfaced; the
  `_mode-*` ground bake-off identified and read against VE1.
