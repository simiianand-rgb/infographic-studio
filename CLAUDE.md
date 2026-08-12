# Infographic Studio — operating rules (auto-loads when working in this folder)

This studio turns a one-line prompt into a **publishable, on-brand infographic**: prompt → KEEL-seeded HTML/CSS → QA loop → **1080×1350 PNG** you own and post. Simi's personal brand only. **Never** apply this to APAS (APAS keeps OBSIDIAN/AURUM).

## The brand layer is EDITABLE and evolving
- The look is **seeded from KEEL** but owned here: `brand/tokens.css`, `brand/infographic.css`, `brand/design-rules.md`.
- `brand/design-rules.md` **is the QA rubric.** When the look changes, edit it there FIRST, then the CSS. Log the change in its Revision log.
- KEEL canon in `About Me/` is never edited in place. A keeper revision here flows back to KEEL only on Simi's explicit sign-off (propose, never auto-edit canon).

## Workflow (every infographic)
1. **Plan first.** Read `brand/design-rules.md`. Pick the template (`numbered-list` / `comparison` / `steps` / `stat`) and the pillar → candy (AI/Tech=blue, Money/Career=lime, Culture=pink, Body/Health=yellow). Draft the brief (headline ≤6 words for UPPERCASE, or 7+ sentence case; one Caslon italic accent word; 3–6 points). **Align with Simi before writing code.**
2. **Copy gate.** Run the copy through **`anti-ai-language-gate`**. No em dashes, no emoji, deny-replace ≤1. **Every number is real (proof bank) or `[VERIFY]`.** Never fabricate a stat/quote/credential on a publishable asset.
3. **Build.** Copy the chosen `templates/*.html` and fill it. Keep the `.canvas`, `.ig-head`, `.ig-body`, `.ig-foot` structure and the footer (headshot + name + handle).
4. **Render + AUDIT.**
   - `node scripts/render.mjs <html> <slug>` → writes `outputs/<slug>/v##_<date>_<time>.png` (+ html twin).
   - `node scripts/audit.mjs <html>` → the **design linter** (mode-aware): canvas/margins, overflow/clipping (hard), spacing scale + dead-space, font allowlist + font-loaded (hard, catches silent fallback) + ≥15px floor (hard), WCAG contrast, one-candy, no-emoji/shadow/monospace, gradient budget. Enforces `references/visual-principles.md`. Must be **≥95 with zero hard fails**.
   - **Read the PNG back** and judge craft against `design-rules.md`. Fix the HTML, re-render, re-audit. **Loop until the audit passes AND it looks right before showing Simi.**
5. **Present** the PNG. Iterate conversationally ("bigger headline", "swap to lime", "reword point 3") → re-render. Every version is kept.

## Rules that never bend
- Canvas exactly **1080×1350**, exported 2×. Content fills the frame, **no dead space**.
- **One candy per poster** (the `--tint`); candy never colors body text.
- Bricolage display headline; **one** Libre Caslon italic accent word max; Inter body ≥16px.
- Pill chips, **no monospace labels**. **No emoji, no box-shadow.** Footer always visible.
- Naming: outputs are `outputs/<topic-slug>/v##_YYYYMMDD_HHMM.{png,html}`. Never overwrite; version increments.

## Files
- `brand/` — tokens, infographic CSS, design-rules (the rubric). `assets/` — `headshot.png`, `fonts/`, `logos/`.
- `templates/` — the 4 layouts. `scripts/` — `render.mjs`, `qa-check.mjs`. `outputs/` — renders. `references/` — Charlie Hills teardown + figures.
- Full runbook: `SKILL.md`.
