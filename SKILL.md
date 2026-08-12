---
name: infographic-studio
description: "Generate a publishable, on-brand (KEEL-seeded) infographic from a one-line prompt: pick a template, write HTML/CSS, QA-loop to >=95, export a 1080x1350 PNG. Simi personal brand only, never APAS. Triggers: 'create an infographic on [topic]', 'make an infographic', 'turn this into an infographic', 'LinkedIn infographic', 'carousel' (v2). Name TBD with Simi (not 'forge')."
---

# Infographic Studio — runbook

Operational steps to produce one infographic. Rules live in `CLAUDE.md` + `brand/design-rules.md` (the rubric). Work from inside `Projects/Infographic Studio/`.

## Inputs to resolve first
- **Topic** (the one line). **Template**: numbered-list · comparison · steps · stat. **Pillar → candy**: AI/Tech=blue · Money/Career=lime · Culture=pink · Body/Health=yellow.
- If the topic is unclear or spans pillars, ask before building (plan mode).

## Steps
1. **Read** `brand/design-rules.md`.
2. **Brief** (plan mode, align with Simi before code):
   - Headline: ≤6 words → UPPERCASE; 7+ → sentence case. One Libre Caslon italic accent word (wrap in `<span class="caslon">`).
   - Subtitle: one line of stakes.
   - Body: 4–6 points (list/steps), or two 4-item columns (comparison), or one number + 3 cards (stat).
   - Footer: headshot + `Simi Anand` + handle + CTA.
3. **Copy gate:** route all copy through `anti-ai-language-gate`. Kill em dashes, emoji, deny-replace >1. Every number real or `[VERIFY]`. Never invent a stat.
4. **Build:** `cp templates/<template>.html _drafts/<slug>.html`, set the `.canvas` pillar class, fill the content. Keep structure + footer intact.
5. **Render + AUDIT (loop):**
   ```bash
   node scripts/render.mjs _drafts/<slug>.html <slug>    # -> outputs/<slug>/v##_date_time.png (+html twin)
   node scripts/audit.mjs  _drafts/<slug>.html           # design linter -> scored report; >=95, zero hard fails
   ```
   The audit (mode-aware) checks margins, overflow/clipping, spacing, fonts (allowlist + actually-loaded + >=15px), WCAG contrast, one-candy, anti-slop. Then **Read the PNG** and judge craft. Fix HTML, re-render, re-audit, **loop until it passes AND looks right** before showing Simi.
6. **Present** the PNG. Take conversational edits → re-render (new version auto-kept).

## Notes
- Fonts are self-hosted (`assets/fonts/`), so renders are deterministic offline.
- `.canvas` modifiers: pillar color (`blue|lime|pink|yellow`), `punch` (corner dots), `flood` (full candy bg — stat only, sparingly). Title size: `.ig-title` default / `.lg` / `.xl` / `.md`.
- Deferred (v2): carousels (multi-slide → PDF). The engine + brand layer carry over.
- Registering this skill in `Reference Library/Skills/` + Notion Engines & Skills DB is a follow-up (name TBD with Simi).
