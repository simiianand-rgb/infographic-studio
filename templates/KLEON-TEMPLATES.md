# Kleon diagram templates — Producer B, INK register

Built 2026-08-19. Five text-bearing diagram types from the Austin Kleon study, rendered as HTML so the
**words are typed and only the strokes are hand-drawn**.

## Why these live here and not in image-gen

`visuals.md` §10: **image generation may never render text or numbers.** An image model invents labels,
axes and statistics, and a wrong number inside a picture never gets proofread. Kleon's work splits cleanly
along that line: his *illustration* technique goes to Producer A (the INK/BONE registers), his *diagram*
types are all text-bearing and belong here.

## The set

| Template | Intent (`visuals.md` §1) | The device |
|---|---|---|
| `kleon-quadrant` | **A5 categorization** | Two hand-drawn axes with arrowheads, four quadrant labels, one circled |
| `kleon-struck-pair` | **A2 elimination / A3 reframe** | Old phrase struck through with a big hand X, new phrase plain beside it |
| `kleon-checklist` | **D5 enumeration** | Hand-drawn empty checkboxes, underlined header |
| `kleon-flowchart` | **C3 decision** | Wobbly boxes, yes/no branches, loop back to the question |
| `kleon-node-map` | **C5 network** | Hand-drawn ellipses, every left node connected to every right node |
| `kleon-venn` | **A5 categorization + D4 stance** | Two circles, the overlap left EMPTY, named from outside by a leader arrow. Device K39 |
| `kleon-venn-bone` | same | The ground-flipped twin of `kleon-venn`, for in-body (S1). Same geometry, accent re-measured |
| `kleon-claim-page` | **C9 orientation + D4 stance** | A display-scale claim over a paragraph of machine-set argument. Device K42, law KL5 |
| `kleon-claim-page-ink` | same | The INK mode of the claim page. Two modes, on Simi's ruling |

All five originals: **1080x1350**, `.tz-canvas dark`, **audit passes with zero fails**. The venn pair
added 2026-08-20, both 100/100.

## The claim page, and the one hole it fills

`kleon-claim-page` is device **K42** (`4.31.26`, `4.25.36`) and law **KL5**: *the claim is drawn, the
argument is typeset.* Kleon sets the claim at display scale in the hand and lets ordinary machine type
carry the reasoning underneath. **The hand is never the body.**

**Why it exists:** nothing else in this folder carries a PARAGRAPH. Every other template is a card
holding fragments, labels or list items. This is the only one where a claim gets argued on the same
canvas, and that was the structural hole in the set.

**It is also the port answer.** The standing objection was that Kleon's register cannot be used without
unlocking Simi's typefaces. That is only true if the hand is the body. Here the split runs Bricolage 800
against Fraunces, which is KEEL exactly as locked, and the hand survives where it always does in this
studio: in the STROKE, the rule under the claim.

Declaring **`data-split="claim-argument"`** with `[data-claim]` and `[data-argument]` turns on four checks:

- `split-faces` (hard) the two must not be the same face. One face is a headline, not a register split.
- `split-scale` (hard) the claim must be at least 2.5x the body, or it reads as a first line.
- `split-hand-not-body` (hard) the body may not be set in a hand face. That is KL5, enforced.
- `split-argument-length` (soft) under ~25 words it is a subtitle, and a quote card would do the job.

Negative-tested on build: collapsing the split to one face at 1.3x fails two hard checks.

**The body size is arithmetic, not taste.** The essay-inline floor is 1.76% of a 680px column, which is
11.97px. A 1080 canvas scales by 0.63 into that column, so body type must be **at least 19px on canvas**
to survive placement. It is set at 26px, landing near 16px in the column: a reading size rather than a
surviving one.

**No dark twin, deliberately.** Law KL3 says his ground flips by page FUNCTION: drawn device pages run
white on black, pages carrying typeset reading matter run black on white. A dark twin of a reading page
would contradict the corpus it came from.

## The venn, and why its rule is a gate rather than a sentence

`kleon-venn` is device **K39** from the Kleon shelf (source `9.27.54`), and it carries two rules:

1. **The lens stays empty.** The overlap is the smallest region on the canvas and it is the one everyone
   writes in. That crowding is exactly what `figqc` flags as text-over-text elsewhere.
2. **The overlap is named from OUTSIDE**, by a leader arrow from a caption below the circles. That is what
   lets the caption run long, and more usefully, **hedge**. A venn that hedges its own overlap argues; a
   venn that labels the overlap classifies.

**The caption sits centred, directly under the lens, and the leader is short** (60px of open ground, then
into the lower half of the lens, `bow:14` so it is nearly straight). Two earlier versions put the caption
at the bottom-left and let the arrow travel diagonally across a third of the canvas: that reads as a
tether, not a pointer. The rule that came out of it — **over a short run a big bow reads as a flourish**,
so bow scales down as the leader shortens.

Neither rule is left to memory. `kleonMarks().venn()` places both labels itself, from the same geometry it
draws with, so new copy re-fits into the lune instead of drifting into the lens, and it publishes the lens
box to `data-lens-box`. Declaring **`data-lens="empty"`** on the canvas turns on two `audit.mjs` checks:

- `lens-empty` (hard) — no text may intersect the published lens box.
- `lens-caption` (hard) — something must carry `[data-lens-caption]`, and it must sit outside the lens.
  An unnamed overlap is not the device, it is an unlabelled venn.

Same declaration pattern as ISOTYPE MODE in `visuals.md` §9c: a gate cannot infer that a shape is a venn
overlap, but it can enforce a declaration. Negative-tested on build — moving the caption into the lens
fails the audit with 2 hard and a score of 47.

**The ground flip is not a colour swap.** `kleon-venn` runs butter `#f6e3a2` for the leader (11.52:1 on
charcoal). On cream that same butter measures **1.13:1**, so the one mark carrying the point of the device
would vanish. `kleon-venn-bone` therefore uses oxblood `#7c1d1a` (9.03:1 measured on cream) with ink
circles. Everything else about the two files is identical, which is the seam working as designed.

## Overriding a register class: match the specificity or lose silently

Found 2026-08-21 while testing the claim page's body face. `.tz-dek.alt` is two classes (0,2,0). A
template that writes `.arg{font-size:31px}` (0,1,0) to override it **does not win, and nothing warns you.**
The test sheet came out confounded because of it: every serif cell silently stayed at 26px.

Use `.arg.tz-dek.alt{...}` (0,3,0) when overriding a register class from a template, and **measure the
computed value rather than assuming the override took.** A one-line puppeteer read of `getComputedStyle`
is what caught this; eye review would not have, because both cells looked plausible.

## The translation rule (do not break this)

**Kleon's layout grammar, Simi's locked type.** Display is Bricolage Grotesque 800, body/subtitles are
Fraunces, eyebrows are Space Grotesk, Caveat is marginalia only. **No marker or handwriting font**, per the
KEEL v5 type lock in `brand/visual-brand-bible.md`.

His hand survives in the **strokes** (axes, boxes, ellipses, X marks, checkboxes, arrowheads), all drawn by
`assets/js/kleon-marks.js` on top of rough.js at `roughness >= 1.4`. That is how you get the human read
without unlocking the face. Copying his lettering would have done the opposite.

## Using them

```bash
node scripts/audit.mjs  templates/kleon-quadrant.html      # must pass, zero hard fails
node scripts/render.mjs templates/kleon-quadrant.html myslug
```

Swap the copy in the `.tz-layer` block. The marks re-measure from the DOM on every render, so they
re-fit new text automatically. Keep element ids (`#win`, `#o1`, `#q`) since the mark script targets them.

## `kleon-marks.js` API

`kleonMarks()` returns `{ arrow, axis, box, ellipse, strike, checkbox, underline, connect, venn, leader, rel, O }`.
All coordinates are relative to `.tz-canvas`. Every call is chainable.

- `venn(container, {r, overlap, labels:[selA, selB], labelW, circle})` — draws two equal circles inside
  the container, centres each label in its own lune, publishes the exact lens box, and leaves
  `m.lens = {x, y, w, h, cx, cy}` for whatever names it. The lens height is exact rather than estimated:
  for two equal circles it is `2 * sqrt(r² - (d/2)²)` where `d = 2r - overlap`.
- `leader(from, {x, y}, {bow, head, gap, ...})` — a curved leader with a hand arrowhead, from an element
  (or a point) to a point. The bow is what separates a leader from a connector: a straight line between
  two labels reads as a relationship, a curve reads as *this word refers to that place*.

## Known tuning items

- **`kleon-flowchart`** leaves the bottom third of the canvas empty. Fine as a poster, worth tightening if
  it ships as a hero.
- **`kleon-quadrant`**: the circle targets the headword only (`#win`), never its subtitle. v01 circled the
  whole block and cut through the italic line underneath.
- Copy in all five is **placeholder in Simi's register**, deliberately carrying no statistics or claims, so
  nothing here needs sourcing. Replace before shipping.

## Still open

`visuals.md` §12: **the two producers are diverging.** These are achromatic bone-on-black; the five
`tactile-*` templates are still cream plus pastels. The first essay using both will carry two identities.
Unresolved by design, not by oversight.
