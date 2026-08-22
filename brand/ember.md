# EMBER — register bible v1

Simi's third register, alongside KEEL and DATUM. **Simi-only.** Never APAS.
Created 2026-08-22. The CSS is `registers/ember.css`; if the two disagree, this file wins.

---

## §0 What this is, and what it is not

**v1 is a deliberate duplicate** of the @her.thirties visual system, measured from source files
and recorded in `Reference Library/Craft Studies/Her Thirties/`. Simi asked for the duplicate as a
starting point to build on.

**It is not cleared to ship.** A register one hue away from its reference is imitation with a paint
job, and this one is currently zero hues away. Shipping EMBER means moving the measured values off
theirs first. What survives that move is the register; what does not was never EMBER, it was theirs.

| Value | Status | Source |
|---|---|---|
| `--r-ground` `#2E0604` | **measured, theirs** | canvas-sampled, 87–93% of painted area |
| `--r-ground-alt` `#F0E9E0` | **measured, theirs** | their bone variant |
| `--r-ink` `#FCFAF7` | **measured, theirs** | 17.62:1 |
| `--r-hi` `#7C1810` | **measured, theirs** | brick, box-fill only |
| `--r-ink-soft` `#C9B0A8` | **EMBER's own** | added, 8.97:1 |
| `--r-mark` `#E8A08C` | **EMBER's own** | added, 8.60:1, dark ground only |
| `--r-mark-ok` `#D2BAB2` | **EMBER's own** | added, 9.97:1 |
| `--r-alarm` `#E8A08C` | **EMBER's own** | added, shares the mark |

The four "EMBER's own" values already belong to Simi and do not need to move. The four measured ones
do.

---

## §1 The register's job

EMBER is the **confessional** register: the thing said quietly, at length, in the first person, where
the reader's response is *recognition* rather than *understanding*.

Its authority comes from looking like a printed page instead of a social caption. That is the whole
mechanism, and it is why the type is justified and why nothing is decorated.

**The tie-breaker**, extending the studio's existing one:

| The artifact's job is to be… | Register |
|---|---|
| liked | KEEL |
| trusted | DATUM |
| **believed** | **EMBER** |

If a piece is arguing, use DATUM. If it is charming, use KEEL. If it is confessing, use EMBER.

---

## §2 The four rules that ARE the register

Colour is the least of it. These four survive any palette change and are what gets carried forward.

1. **One ground, about 90% of painted area.** Measured 87–93% on every source slide across seven
   months. A second colour touching the ground is the fastest way to stop being EMBER.
2. **Italic is the default, not the emphasis.** The whole register sets italic, body included. No
   bold exists anywhere. Emphasis is made by **size and position only**. This is the signature.
3. **The text block floats.** Placed optically, never on a grid, with a large empty area below it
   that is structural rest rather than leftover space. Consecutive slides move the block so the deck
   does not read as one repeated card.
4. **Nothing ornamental.** No rules, icons, photographs, progress dots, decorative numerals, shadow,
   texture or outline. `--r-stroke`, `--r-shadow` and `--r-texture` are all zero and that is
   load-bearing, not an oversight.

---

## §3 Type

| Role | Face | Notes |
|---|---|---|
| display / dek / voice | **Playfair Display Italic** | 400 only. Never bolded. |
| label / utility | **Inter** | A declared **stand-in**. The source pairs its serif with a licensed grotesque in the Aeonik / Sofia Pro family. Inter is the nearest self-hosted face, not a match. |

Playfair was identified by rendering candidates side by side against upscaled crops at matched size.
The decisive tell is the **double-storey italic `g`**, which most italics do not have. Lora, EB
Garamond, Libre Baskerville and Cormorant were all tested and rejected on stroke contrast and the `g`.

Both faces are self-hosted in `assets/fonts/`, declared in `fonts.css` as of 2026-08-22. If an EMBER
render looks wrong, check the font actually loaded before checking anything else. That failure mode
has already cost this studio once, when Instrument Serif silently fell back to Georgia for weeks.

---

## §4 Contrast, computed

**On oxblood `#2E0604`:**

| Pair | Ratio | Verdict |
|---|---|---|
| ink `#FCFAF7` | 17.62:1 | body, display, everything |
| ink-soft `#C9B0A8` | 8.97:1 | masthead, attribution |
| mark `#E8A08C` | 8.60:1 | the one rationed point |
| mark-ok `#D2BAB2` | 9.97:1 | second mark |
| **brick `#7C1810`** | **1.74:1** | **BANNED as ink on this ground** |

**On bone `#F0E9E0`:**

| Pair | Ratio | Verdict |
|---|---|---|
| ink `#2E0604` | 15.24:1 | body, display |
| brick `#7C1810` | 8.74:1 | the mark on this ground |
| **mark `#E8A08C`** | **1.77:1** | **BANNED on bone** |

**The mark swaps by ground.** Warm salmon on oxblood, brick on bone. The bone variant
(`.reg-ember.g-bone`) already re-points it. This is the one thing most likely to be got wrong when
extending the register.

---

## §5 The accent problem

The source has **no accent on its dark ground at all**. It is strictly ink-on-ground, and its brick
appears only as a fill behind white type inside headline boxes.

So, following the DATUM precedent in this studio:

- `--r-accent` is **a step along the lightness ladder, not a hue.** Elevation is value.
- `--r-mark` is the rationed pointed-at mark: a dot, a rule, one word. **Never a fill, never an area.**
- A template that paints `--r-accent` as a coloured area comes out of EMBER **tonal**, which is
  correct. If it needs a coloured area, it is a KEEL template and should say so.

**Accent-hue modes are explicit no-ops.** `.m-pink`, `.m-peri`, `.m-butter` rotate KEEL's pastels;
EMBER has no pastel axis. `.m-loose` is also a no-op, because a wavering hairline reads as a rendering
fault on a register this still. Written down rather than silently remapped, per `_roles.md`.

---

## §6 What EMBER is good at, and what it is bad at

**Good at:** first-person narrative carousels, confession and recognition pieces, quote slides, the
PARABLE-9 format, anything where the reader should feel spoken to rather than taught.

**Bad at:** data. There is no chart language here, no second series colour, and no legal way to paint
areas. A bar chart in EMBER is a DATUM artifact wearing the wrong clothes. Send it to DATUM.

**Untested:** covers (S2). The cover ruling is KEEL (studio CLAUDE.md, 2026-08-20) and nothing here
changes that. If EMBER ever takes a cover it needs its own ruling first.

---

## §7 Open, for the refinement pass

These are the decisions v1 deliberately did not make.

1. **Move the ground off `#2E0604`.** The register needs a ground that is Simi's. What must hold:
   roughly 90% coverage, single hue, lightness under about 12%, saturation high enough to read warm
   rather than neutral at full size and near-black at thumbnail.
2. **Decide whether Playfair stays.** It is the strongest single tell of the source. Keeping it is the
   most identifiable borrowing in the register. Instrument Serif is already licensed here and holds
   better at small size, though it sparkles less.
3. **Decide whether bone survives as the second ground,** or whether EMBER is dark-only and the light
   confessional job goes to KEEL.
4. **No gate exists yet.** DATUM has `datumqc.mjs` (28 checks). EMBER has none, so an EMBER artifact
   is currently only checked by `audit.mjs`, which is canvas-shaped and will not catch a register
   violation. Rules §2.1 through §2.4 are all machine-checkable and should become `emberqc.mjs`.

---

## Revision log

- **2026-08-22 · v1 created.** Duplicated from the @her.thirties decode. Ground, ground-alt, ink and
  brick measured from source; ink-soft, mark, mark-ok and alarm added because the source is
  monochrome and the role contract requires them. Playfair Display self-hosted and added to
  `fonts.css`. Simi-only. Not cleared to ship, by design.
