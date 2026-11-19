# infographic-studio

The visual engine behind Simi Anand's figures: a prompt becomes an on-brand, gated,
publishable PNG. Four registers, 68 templates, 54 catalogued devices, three gates.

**Private repo.** It carries two licensed typefaces (Casual Human, Editorial Today) that are
purchases, not open fonts, and serving the font *files* from a public URL is the one clause
still unresolved in `assets/fonts/LICENCE-OPEN-QUESTION.md`. Keep it private until that is
answered.

## Start here

| you are | read |
|---|---|
| any AI tool | **[`AGENTS.md`](AGENTS.md)** — the contract. Same rules for Claude, Codex, Cursor, Grok |
| Claude Code | `AGENTS.md`, then `CLAUDE.md` for the deeper standing context |
| a model that cannot clone | paste **`Infographic-Studio_Portable-Context_v1.md`** |
| a human, picking up the work | `NEXT.md`, then `The-Picture-Machine_v1.html` |

The runbook is `SKILL.md`. The law is `visuals.md`. The rubric is `brand/design-rules.md`.

```bash
npm install
node scripts/templates.mjs                          # what exists
node scripts/render.mjs _drafts/<slug>.html <slug>   # make the PNG
node scripts/audit.mjs  _drafts/<slug>.html          # >=95, zero hard fails
```

## Where this sits

```
Infographic Bible  (simi-os/Reference Library/Craft Studies/)
        │  upstream. Wins on conflict. The print PDF is the thing Simi reads.
        │  Mechanics of any new visual system register BACK into it.
        ▼
bible-data/        pinned read-only copies of the parts the gates read
        ▼
this repo          THE engine. Templates, registers, scripts, gates, exemplars.
        ▼
simi-skills        the installed skill wrapper, so "make an infographic" fires.
                   A pointer, not a second copy.
```

`simi-os/Projects/Infographic Studio/` is now a **working copy**. Canon is here.

## Why it was extracted

Three things were broken while it was a folder inside `simi-os`:

1. **Nothing rendered was backed up.** The parent repo excludes `*.png` everywhere, so the 19
   newsletter covers — an inventory you pick from, not something you re-render — existed on one
   machine only.
2. **It was not self-contained.** `scripts/figqc.mjs` reached three levels up for the glyph
   floors and, when that read failed, printed a warning and *passed the figure anyway*. The size
   law stopped being enforced the moment the folder moved, silently. It now exits non-zero.
3. **One tool could reach it.** Codex, Cursor and Grok could not, so every tool produced
   something slightly different.

## Keeping the vendored copies honest

```bash
python3 bible-data/repin.py --check     # drifted from upstream?
python3 bible-data/repin.py --pull      # re-copy and re-pin
python3 bible-data/make-device-shelf.py # regenerate DEVICE-SHELF.md after a pull
```

A copy does not announce that it has gone stale. The taxonomy gains a surface, the register
gains a device, and every gate here keeps passing against last month's law while looking
authoritative. `--check` is cheap; run it before you trust a gate.

## What is not here, on purpose

`outputs/` (588M of superseded variant renders) and `_drafts/` are gitignored — `exemplars/`
carries one proven render per template instead. `shelf_audit.py` and `build_print_pdf.py` stay
in `simi-os` because they read things that do not travel. Others' reference imagery stays in
`simi-os/Reference Library/`; the citations pointing there are provenance and are meant to.
