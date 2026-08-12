# Reference — MarTech AI: "Design in Claude Code (not Canva or Figma)"

> **Parsed reference for the Infographic Studio build.** This is a full teardown of Charlie Hills' MarTech AI newsletter (23 pages, PDF), text + every load-bearing image. Source of the *method* we are adapting to build Simi's own KEEL-branded infographic agent. It is reference/swipe material — never Simi's own publishable content.

- **Source:** Charlie Hills, *MarTech AI* newsletter — "Design in Claude Code (not Canva or Figma)"
- **Dated:** Apr 12, 2026
- **Original file:** `Reference_MarTech-AI-Design-in-Claude-Code_v1.pdf` (this folder)
- **Rendered figures:** `figures/` (this folder)
- **Pillars:** 06 (AI/tech fluency), 07 (marketing/distribution), 11 (build-in-public / operator)
- **Grounding:** every impression count, price, version count, and date below is **Charlie's own claim, unverified** — treat as `[VERIFY]` if ever repeated publicly. His exact skill/folder config is deliberately withheld (see §7); everything here is reconstructed from what he showed.

---

## 0. The one-line thesis

> "AI design is moving from **accepting outputs to owning them**."

The piece frames four levels of AI design, escalating in control. Most creators sit at Level 1 and stop. The value is in Level 3 (Claude Code), which is what we are rebuilding for Simi.

---

## 1. The four levels (the spine of the piece)

| Level | Tool | What it is | Trade-off | Use when |
|---|---|---|---|---|
| **1** | **Gemini** (prompt → image) | Describe it, Gemini renders a full image in ~30s. | Zero brand control, zero editability. "You get what you get" — if it's 90% right, your only move is regenerate and hope. No memory between sessions. | Quick single-use visual, no need to match brand. |
| **2** | **Claude Chat / Cowork** (HTML/CSS in chat) | Claude writes the visual as **HTML+CSS code** instead of a flat image. Upload brand kit, it rewrites to match. | More layout control, less creativity than Gemini. Not sized for social (1080×1350), not on-brand by default, and **every change = another generation → burns usage fast** (he hit limits even on 10× Max). | Want more structure than Gemini but not ready for Claude Code. |
| **3** | **Claude Code** (code-generated design) | Give Claude Code your brand rules, hex, fonts, layout specs as a **skill + folder system**. It generates HTML/CSS, converts to PNG, you own the file, every pixel editable. | Real cost = **setup** (days of iterating prompts, brand context, templates, QA scripts). | You have a defined brand, want fully editable visuals, will invest setup time. **← This is what we're building.** |
| **4** | **Vislo** (his product, $19/mo) | A visual app that wraps Level 3: upload brand kit once, generate on-brand visuals, edit in a visual editor instead of code. | It's a paid product / soft CTA. Level 4 sits between L1 accessibility and L3 control. | (His monetization play — context only, not our path.) |

**Key framing line:** "The gap between Level 1 and Level 3 is where 95% of content creators are stuck." Level 1 = accessible but no control; Level 3 = full control but hours of setup.

---

## 2. Why Level 3 wins (the argument for building the agent)

- **Brand consistency compounds.** Rules are baked into the system, so every infographic shares palette, type, spacing. "My audience recognises the style before they read the content. Each new piece reinforces the one before it."
- **You own a real file.** HTML on your machine, not a chat preview. Every pixel editable.
- **Code renders faster and consumes less usage** per generation than image-gen or Cowork. (He prefers Claude Code over Cowork specifically because Cowork "burns through your usage in a fraction of the time doing the same work.")
- **Proof of system** (his claims, `[VERIFY]`):
  - "54 Claude Code resources" post → **171,915** impressions (fig shows 171,954)
  - "Claude Code has 93 commands" post → **123,024** impressions (fig shows 123,034)
  - Both used code-generated infographic visuals.

> `figures/fig_proof-linkedin-impressions.png` — LinkedIn analytics screenshots of the two posts.

---

## 3. THE SYSTEM ARCHITECTURE (the blueprint — most important section)

> `figures/fig_folder-architecture.png` — Finder screenshot of his `infographic-generator/` folder.

His generator folder = **11 subfolders + SKILL.md + CLAUDE.md** (+ a couple of loose .md files). Reconstructed from the screenshot:

```
infographic-generator/
├── node_modules/        # deps (Puppeteer etc. for HTML→PNG)
├── scripts/             # QA, review, edit, and export scripts (Node)
├── outputs/             # rendered PNGs, versioned + timestamped
│   └── claude-modes/v2_20260410_1110.png   # <topic-slug>/<version>_<date>_<time>.png
├── assets/              # headshot (footer), tool logos (auto-pulled by name)
├── references/          # design guidelines / brand rules
├── briefs/              # per-infographic briefs
├── specs/               # spec docs
├── logs/                # run logs
├── templates/           # reusable HTML templates (he mentions ~17 CSS components in the other infographic)
├── prompts/             # prompt library
├── _drafts/             # working drafts
├── CLAUDE.md            # project root rules — read before every build
├── SKILL.md             # the infographic-build skill (rules locked in)
├── morning-briefing.md  # (his own daily doc)
└── mega-prompt.md       # a large reusable prompt
```

**What each key piece does:**
- **CLAUDE.md** — hex colours, font, canvas size (1080×1350), QA rules. Claude reads it before every build.
- **SKILL.md** (`infographic-build`) — locks the design rules (body text ≥15px, no box-shadow, no emojis, footer always visible, etc.).
- **assets/** — headshot so Claude always puts it in the footer; tool logos so "create a cheat sheet including these tools" auto-pulls the right logo without re-explaining.
- **templates/** — a library of working HTML layouts; Claude picks the right one per topic.
- **scripts/** — QA sub-agent scoring + a visual editor (`node scripts/edit-infographic.js <file>.html`) + the HTML→PNG export.
- **outputs/** — every version kept, PNG + HTML twins, timestamped.

---

## 4. THE WORKFLOW (one-line prompt → posted PNG)

> `figures/fig_planmode-terminal.png` (plan mode) · `figures/fig_qa-agent-output.png` (QA scoring)

1. **One-line prompt:** "Create an infographic on [topic]."
2. **Plan mode.** Claude Code enters plan mode, picks the right template, proposes a layout, you align on the brief **before it writes a line of code**. (Screenshot: Claude Code v2.1.100, Sonnet 4.6, Max.)
3. **Generate.** Approve → it writes the HTML file.
4. **QA sub-agent scores it** against the design guidelines, auto-refines, loops until **≥95/100**, *before you ever look at it*. Example QA output (fig, real):
   > **QA Score: 91/100** — "Layout, text, and brand all pass. Five distinct visual treatments — chat mockup, layer stack, flow diagram, comparison table, tier rows. Footer centred, no dead space, no emoji icons, all text above 15px floor. Minor 9 points off: the subtitle pushed the header to two lines, slightly compressing section proportions. Nothing that reads as broken at feed size."
   > **Render:** `outputs/claude-modes/v2_20260410_1110.png`
   > Then it offers common edits ("Bigger text", "Different colour on any bar", "Swap the Projects visual", "Reword copy") or opens the visual editor.
5. **Export.** HTML → PNG (retina, 1080×1350) via Puppeteer/Node, saved to `outputs/<topic-slug>/`.
6. **Iterate conversationally.** "You show it what good looks like. You show it what bad looks like. You talk to Claude Code the way you'd brief a designer, and it adjusts."

**Versioning (from fig):** every version is a saved `v###_YYYYMMDD_HHMM.html` + matching `.png` twin (e.g. `v107_source.html`, `v108_20260408_1345.png`, `v109_20260408_1346.png`). Nothing overwritten.

**Reality check (the honest part):** "AI doesn't get it right on the first generation. Or the fifth." One infographic took **109 versions**. Another ("Meet Your Claude Code Marketing Team") was **6 versions in ~45 min**. The generation is 30 seconds; the *system behind it* took days to build.

---

## 5. THE DESIGN RULES (extract these into Simi's SKILL.md — KEEL-adapted)

Locked rules he bakes in (from CLAUDE.md/SKILL.md + the QA checklist he narrates):

- **Canvas:** 1080×1350 (LinkedIn/social portrait), retina PNG export.
- **Body text floor:** **≥15px minimum** (a hard QA check — "all text above 15px floor").
- **No box-shadow.**
- **No emoji icons.**
- **Footer always visible** — centred, carries the headshot + "Follow / Join N readers at [handle]".
- **Font:** Space Grotesk (his brand) — *we swap this for KEEL's type.*
- **Brand colours baked in** — one palette, applied to section bands, bars, tags.
- **QA gate:** 15+ checks, must score **≥95/100** before the human sees it. Checks include: font sizes, footer present, no dead space, brand colours, ≥15px floor, no emoji.
- **Multiple distinct visual treatments per piece** (chat mockup, layer stack, flow diagram, comparison table, tier rows) — density without sameness.

**Hard dependency he stresses:** *"None of it works without a defined brand."* If the brand isn't a documented system (colours, type, spacing logic written down), the output looks generic — the AI falls back to defaults. **Simi already has this: KEEL.** That is our unfair advantage vs a cold-start builder.

---

## 6. The output aesthetic (design swipe — what "good" looks like)

Two example infographics he built with the system (study the layout language, not the brand):

> `figures/fig_example-which-claude-mode.png` — **"Which Claude Mode Should You Use?"**
> Structure: dark serif-ish bold header with one accent-colour word; one-line subtitle; **4 numbered colour-coded section bands** (01 Chat / 02 Projects / 03 Skills / 04 Cowork), each a different hue (blue/purple/yellow/green); each band mixes a UI mockup, tag chips, a mini flow (Write→Save→Call→Same output), and a **comparison table** (Chat Projects vs Cowork across Storage/Output/Memory/Platform); a "THE SIMPLE VERSION" 4-row colour-keyed summary; dark footer bar with headshot + follow line. High density, zero dead space, flat (no shadows), no emoji.

> `figures/fig_example-marketing-team.png` — **"Meet Your Claude Code Marketing Team"**
> An **org-chart infographic**: "34 Claude Code skills organised like a real marketing department." CEO node at top (`product-marketing-context`), then 7 colour-coded department columns (SEO & Content / CRO / Content & Copy / Paid Ads / Growth / Sales & GTM / Strategy), each a stack of role cards (name in mono, job title in italic, one-line description, a headshot avatar). Cream background, coloured department header pills, thin connector lines, footer follow bar. Attribution line: "Based on the marketingskills repo by Corey Haines."

Common design DNA across both: **bold oversized header + single accent word · numbered/colour-coded sections · lots of small structured cards · comparison tables · mono labels · flat fills · persistent branded footer with headshot.**

---

## 7. What he deliberately withholds (and the honest caveats)

- **He does NOT share his exact folder setup or skill config** — "Partly because it changes every week... partly because I'm selfish and this is my competitive edge right now." So there is **no repo to copy**; we rebuild from the method.
- "No single GitHub repo generates perfect branded infographics when you install it." The work is: iterate prompts → configure brand context → test across content types → build a template library → write QA scripts.
- **The learning loop** (how the system compounds): every generation → (1) update CLAUDE.md, (2) refine HTML templates, (3) tweak design guidelines, (4) add reference files for edge cases, (5) build QA scripts to catch mistakes.
- Carousels use the same system: "create a carousel on [topic]" → each slide as PNG, full carousel rendered as PDF (`figures/fig_carousel-workflow.png` shows a 617-line HTML write + a "Claude Modes Carousel" 415KB PDF).
- **Vislo** is his product (Level 4, $19/mo founding price) — the whole piece is partly a funnel to it. Not our concern except as context.

---

## 8. Takeaways for OUR build (`Projects/Infographic Studio/`)

What we adopt vs change when building Simi's `simi-infographic-forge`:

| Charlie's system | Our adaptation |
|---|---|
| Space Grotesk + his palette | **KEEL** design system (colours, type, spacing) — the whole point of ownership |
| His headshot in footer | Simi's brand footer (headshot + handle per KEEL) |
| `infographic-generator/` folder + SKILL.md + CLAUDE.md | Same shape, rebuilt in `Projects/Infographic Studio/` |
| QA sub-agent, ≥95/100 gate, 15+ checks | Reuse the pattern; wire our checks to KEEL rules + Simi's ship gates (anti-ai on any copy) |
| Puppeteer HTML→PNG, versioned outputs | Same export pipeline; versioned twins |
| Template library (~17 CSS components) | Build our own KEEL template kit |
| 1080×1350, ≥15px, no shadow, no emoji, footer always | Adopt as baseline; reconcile against KEEL specifics |
| His rules = undocumented/private | Ours = documented (KEEL already is) → our cold-start is warm |

**The one hard prerequisite is already met:** a documented brand system (KEEL). That's the thing he says everything depends on, and the thing most people don't have.

---

*Parsed from the source PDF (23 pp, text + images) on 2026-08-07. Figures are 2× page renders. Not registered in `source-of-truth-index.json` — this is working reference inside an active build folder, not canon.*
