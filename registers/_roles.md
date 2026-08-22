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
| `--r-mark` | the RATIONED pointed-at mark | a dot, a rule, an underline. Never an area. Added 2026-08-20 when DATUM was ported: its accent budget caps gold plus jade under 1% of painted area, so `--r-accent` cannot be its accent. In a register with no ration this may equal `--r-ink`. |
| `--r-mark-ok` | confirmed / passed | the second rationed mark |
| `--r-hi` | highlighter fill | behind a word, never behind a sentence |
| `--r-display` | display face stack | headlines |
| `--r-display-weight` | display weight | |
| `--r-display-track` | display tracking | |
| `--r-display-case` | display case | `none` or `lowercase` |
| `--r-label` | label face stack | axes, values, body |
| `--r-dek` | THE DEK face | the line directly under a bolded headline. **Added 2026-08-20.** Ruled to Inter for KEEL that day (`design-rules.md`), and the ruling has to reach this layer or the two KEEL definitions diverge |
| `--r-dek-alt` | the dek's opt-in alternate | kept, not deleted. A register names its serif fallback here |
| `--r-voice` | THE HUMAN VOICE face | the second speaker. Commentary and conclusions only — never data, never a headline |
| `--r-voice-case` | voice case | |
| `--r-radius` | corner radius | one value, applied to every corner in the system |
| `--r-stroke` | outline weight | `0` for registers that do not outline |
| `--r-shadow` | offset shadow | `none` for flat registers |
| `--r-texture` | overlay texture | `none` for flat registers |

## A mode that does not apply must do NOTHING

Registers do not all share axes. DATUM's accents are SEMANTIC (gold means "the
thing being pointed at", jade means "confirmed"), so rotating them swaps meanings
rather than looks: `.m-pink`, `.m-peri`, `.m-butter` are explicit no-ops there.
Its hand lives in the line quality of a drawn figure, not a wobbling container,
so `.m-loose` is neutralised for its frames — a wavering hairline reads as a
rendering fault on that register, not as a human.

Write the no-op down. A mode silently remapped to something wrong is worse than
a mode that visibly does nothing.

## Not every template survives every register

Proven on the first swap: `cover-hero` carries an eyebrow, and DATUM §11 makes
eyebrows document-only, so its own gate hard-failed the cover on sight. The fix
is a register-conditional rule in `datum.css`, not a colour change and not a
suppressed check. **A template is register-agnostic in its COLOUR and TYPE, not
automatically in its COMPONENTS.**

## Scoping

A register is applied by wrapping a graphic in its class: `.reg-lennys`, `.reg-keel`, `.reg-apas`.
Identical markup inside two different wrappers produces two different graphics. That swap is the
demonstration that the engine and the skin actually separate; if a template only looks right in one
wrapper, the template is wrong.

## Registers

- `lennys.css` — decoded from the 2026-08-19 scrape, measured from pixels. A reference register:
  used to prove a recreation is faithful, never used for Simi's or APAS's own output.
- `keel.css` — Simi's. KEEL v5 tactile-editorial, ported from `brand/tactile.css`.
- `apas.css` — APAS.AI. Written 2026-08-22, unblocking this line. Deck black `#0C0B0A` and ivory
  `#F1EFE5` grounds, gold `#C8962E` as a RATIONED mark rather than a paintable accent, Inter plus
  Playfair Display, flat, hard-edged. Sourced from the `apas-brand/` repo, which the APAS project
  CLAUDE.md ranks above the OBSIDIAN and AURUM skills, so where OBSIDIAN disagreed (pure black and
  white grounds, gold as a paintable weapon, gold `#D4A017`) the brand repo won. Modes: `.m-light`,
  `.m-poster` (the one sanctioned uppercase), `.m-sky` (the RegOS pop, which REPLACES gold rather
  than joining it). APAS only. Never Simi.

  Worth recording: STEERSMAN's measured gold is `#C8962E`, the same value the brand ships, and its
  law ("no second accent", achromatic figures) is the law DATUM reached independently. The port took
  DATUM's shape rather than KEEL's for exactly that reason.

## Known limit, stated rather than hidden

The Lenny's register cannot reproduce their exact typefaces. Their graphics are rasters and the type
is baked in; pulling the site CSS returned the site's fonts, which are a different register entirely.
`lennys.css` therefore substitutes the nearest available self-hosted faces and says so in the file.
Colour, geometry, shadow and structure are measured and exact; the type is a stand-in.
