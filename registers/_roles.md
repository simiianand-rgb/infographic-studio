# The role contract — what a register is allowed to set

A **template** describes what a graphic does. A **register** describes what it looks like.
The seam between them is this list of role variables and nothing else.

**A template may not contain a literal hex value or a font name.** If it does, it is not a
template, it is one brand's graphic with the markup exposed. That rule is the whole reason the
Infographic Studio can serve SIMI and APAS from one engine while never letting their registers cross.

Every register file defines all of these. Nothing more is needed and nothing less will render.

| Role | What it is | Notes |
|---|---|---|
| `--r-ground` | the frame's ground | the default surface a graphic sits on |
| `--r-ground-alt` | second ground | a register may use this to mean a different KIND of graphic (see Lenny's: cream = data, peach = editorial) |
| `--r-surface` | card / panel fill | a shape sitting on the ground, not a background |
| `--r-ink` | primary ink | text, strokes, outlines |
| `--r-ink-soft` | secondary ink | labels, axes, anything demoted |
| `--r-accent` | primary accent | the one colour that marks location |
| `--r-accent-2` | second accent | second series, or a highlight sweep |
| `--r-accent-3` | third accent | deliberately the weakest |
| `--r-alarm` | consequence colour | spent once per frame, on the outcome |
| `--r-hi` | highlighter fill | behind a word, never behind a sentence |
| `--r-display` | display face stack | headlines |
| `--r-display-weight` | display weight | |
| `--r-display-track` | display tracking | |
| `--r-display-case` | display case | `none` or `lowercase` |
| `--r-label` | label face stack | axes, values, body |
| `--r-voice` | THE HUMAN VOICE face | the second speaker. Commentary and conclusions only — never data, never a headline |
| `--r-voice-case` | voice case | |
| `--r-radius` | corner radius | one value, applied to every corner in the system |
| `--r-stroke` | outline weight | `0` for registers that do not outline |
| `--r-shadow` | offset shadow | `none` for flat registers |
| `--r-texture` | overlay texture | `none` for flat registers |

## Scoping

A register is applied by wrapping a graphic in its class: `.reg-lennys`, `.reg-keel`, `.reg-apas`.
Identical markup inside two different wrappers produces two different graphics. That swap is the
demonstration that the engine and the skin actually separate; if a template only looks right in one
wrapper, the template is wrong.

## Registers

- `lennys.css` — decoded from the 2026-08-19 scrape, measured from pixels. A reference register:
  used to prove a recreation is faithful, never used for Simi's or APAS's own output.
- `keel.css` — Simi's. KEEL v5 tactile-editorial, ported from `brand/tactile.css`.
- `apas.css` — blocked on the APAS register migration (STEERSMAN + DATUM). Not written yet.

## Known limit, stated rather than hidden

The Lenny's register cannot reproduce their exact typefaces. Their graphics are rasters and the type
is baked in; pulling the site CSS returned the site's fonts, which are a different register entirely.
`lennys.css` therefore substitutes the nearest available self-hosted faces and says so in the file.
Colour, geometry, shadow and structure are measured and exact; the type is a stand-in.
