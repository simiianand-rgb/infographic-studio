# Infographic Studio — where we left off (2026-08-12)

Pick-up note for the next session. The engine is built and checkpointed to `main` (pushed to GitHub). This file = the state + the open threads.

## What this is
A code-generated infographic engine: one prompt → KEEL-seeded HTML → **audit ≥95** → Puppeteer PNG, for newsletter + social graphics. On Simi's real **KEEL v5 "Tactile-Editorial"** aesthetic.

## The source of truth (read these first)
- `brand/visual-brand-bible.md` — **the locked color + mark system** (invariant = medium/mark; color = strategic variable; never red; light/dark; the humanization dial).
- `../Visual-Engine-Spec_v1.md` + `../Character-and-Color_Reference_v1.md` — the fuller strategy + color psychology + the type taxonomy.
- `brand/tactile.css` — the live KEEL v5 layer. `brand/design-rules.md` — the older sharp/hand-drawn rules.
- `references/visual-principles.md` — the audit's philosophy (Tufte / Urban).
- Craft studies behind the decisions: `Reference Library/Craft Studies/Ruben Hasid/` (thumbnail + color audit), `Tim Urban/` (graphics + writing).

## LOCKED (do not re-litigate without Simi)
- **Recognition = the medium, not one color.** Invariants: warm cream `#f5f0e6` + riso grain, ink `#211f1b`, **Bricolage 800 + Fraunces**, the **highlight mark**.
- **Color = strategic variable** (light touch): pink = culture/personal/proof · periwinkle = tech/ideas/systems (default/house) · butter = money/career. **Never red/orange.**
- **Light + dark mode** = the `.dark` class on `.tz-canvas`.
- Type: quote cards use HER fonts (Bricolage/Fraunces), not marker. Caveat = annotation/marginalia only.

## Built + committed (in `templates/`)
5 tactile archetypes on the locked system: `tactile-quote`, `tactile-numbered`, `tactile-stat`, `tactile-comparison`, `tactile-timeline`. Each passes the audit, light + dark.
Also older, **not yet migrated**: 4 sharp (cool-candy) — `numbered-list`, `comparison`, `steps`, `stat`; 6 hand-drawn — `handdrawn-*`.

## How to run
```
cd "Projects/Infographic Studio"
npm install                                   # puppeteer (fonts + rough.js are committed)
node scripts/render.mjs templates/tactile-quote.html myslug   # -> outputs/myslug/vNN.png
node scripts/audit.mjs  templates/tactile-quote.html          # design linter, must be >=95
```

## OPEN DECISIONS (Simi to pick)
1. **Humanization default** — 3 levels kept: `clean` / `handwritten (light, recommended)` / `+frame+doodle (full)`. Demos were in `_drafts/human-a.html` + `human-b.html` — **NOTE: `_drafts/` is gitignored, so those demo files are local-only, not in the repo** (the approach is documented in the bible; rebuild if needed). To wire: a `humanization` option per piece.

## PARKED THREADS (not started)
- **Carousel** (multi-slide → PDF). Simi said "not yet."
- **Higgsfield cover/hero layer** — the pen-and-ink metaphor illustration that sits ABOVE the inside graphics (Producer A in the Visual Engine spec). Locked style-prompt is in `../../Personal Website/03_DESIGN-REFERENCE/Simi_Thumbnail-Imagery-System_v1.md`.
- **Migrate the 4 old sharp candy archetypes** onto the tactile system.
- **Newsletter inline-SVG export** (responsive web embed beside the PNG).

## FOLLOW-UPS THAT NEED OTHER SETUP
- **Register the skill** `simi-infographic-studio` (`Reference Library/Skills/…/SKILL.md`, committed) in the **Notion Engines & Skills DB** + `source-of-truth-index.json` — needs Notion auth (was unavailable).
- **Install** it as a live-triggerable Claude Code skill (needs an interactive install + restart).
- **Screenshots Simi mentioned never synced** into `Inbox/Unsorted/` — re-drop them; they may sharpen the humanization/handwriting layer.

## Git
Everything above is on `main`, pushed (`origin/main`). The exploration `_drafts/` and `outputs/` are gitignored.
