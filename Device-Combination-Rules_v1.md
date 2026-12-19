# Device combination rules v1

Registered 2026-12-19 from the Visual MBA pilot rounds (worked-ledger, converging-hub).
Every rule below came from a correction Simi made to a draft. Pointer in visuals.md §20.
The Infographic Bible print stays the source of truth; these rules register there at the next print.

## 1. The takeaway test (first, before any device)
Reading the graphic, the reader must know exactly what they learned. Write that lesson as the title.
- A description of one invented case teaches nothing ("what went into one signed deal" failed).
- Names and anecdotes the reader cannot place are noise, not context ("Northwind signs" failed).
- Plain, self-contained labels. If a label needs a backstory, rewrite it.

## 2. No reading instructions inside the graphic
If the figure needs "how to read it", the figure is wrong. Fix the shape, not the footer.
The footer may carry only provenance: source, "invented example", "illustrative figures".

## 3. Claims stay inside their evidence
- No universal rule from an invented example ("miss one and the deal stalls" failed).
- Scope to the source ("FICO score", not "credit score"); say "typically", "about", and that weights vary by profile when the source does.
- Arrow direction is declared and means input, not cause. converging-hub refuses "causes" without an evidence string.
- Numbers are checked by the template. worked-ledger refuses to draw if declared subtotals do not add up.

## 4. Combine devices for meaning, never for decoration
Each graphic is one STRUCTURE plus one EMPHASIS plus, where something can be shown, SUPPORTING VISUALS.
Name each device in the template header and what it adds. Anything that adds no meaning comes out.

| layer | job | examples | ration |
|---|---|---|---|
| Structure | carries the relationship | slab ladder (ledger), many-to-one hub | one per frame |
| Emphasis | points at the lesson | highlighter swipe on the title's key words and on the one key node; circled total; gold mark dot | one target, repeated at most in title + figure |
| Supporting visuals | shows what a label names | small glyph examples for a category; mini timeline for a duration; hatched chunk for money leaving | only where a picture explains something the words cannot (same test as §5 and scorecard P6); never a generic icon per label |
| Hand voice | personality and asides | Kleon rough strokes (m-loose), Caveat notes beside the thing they explain | short, never carries the claim alone |

## 5. Show, from the first draft
Wherever a picture can explain something the words cannot, the first draft already includes one that fits
this lesson. Do not wait for revision. Choose its form from the content: examples for a category, a timeline
for time, a chunk for a quantity leaving, two people holding one file. Not every label needs a picture, and
a generic icon on each label is decoration, not explanation. Same rule as scorecard P6.

## 6. Avoid repetition
- Not the same emphasis twice in a row across a series; rotate swipe, circle, size, mark.
- Not the same structure twice in a row (visuals.md one-device-per-frame law).
- Dashed lines already mean "the losing path"; routes and leaders use solid hand strokes.

## 6b. Roles stay fixed inside a device; choices vary across graphics
- Inside one device, a visual role never changes meaning. worked-ledger: shared frame = the supplied starting amount (whatever the data declares as start),
  lead-accent fill = what remains (butter for money, pink for culture, periwinkle for tech, see §6e), hatched chunk = what left, circle + gold dot = the answer.
- Spans come from the checked arithmetic. A small value stays small (a cost of a few percent stays a sliver) and gets a legible
  callout; never exaggerate a mark to make it easier to see.
- The house VOCABULARY is consistent: when a mark appears it looks and means the same (Kleon rough stroke,
  highlighter swipe, circle, gold dot, Caveat asides, KEEL colours in their roles). That does not mean every
  mark or colour appears in every graphic; each graphic uses only the ones its lesson needs.
- Heading and supporting devices are chosen per lesson. Walona Handraw caps (body class h-personality) for
  graphics that want warmth or a hand-made voice; the current KEEL display heading where precision or
  authority reads better. Never one heading for everything.

## 6c. People (figure-marks.js)
- A person appears only when the pose carries the point: facing, turning away, reaching, holding together.
- One body grammar: open-circle head, stroke spine and limbs, same weight as the arrows. No faces, clothing,
  skin tone or gender cues. A short brow tick shows which way they face; no tick means their back is turned.
- Accent goes on the object a person acts on, never on the body. Size never encodes quantity.
- Poses are a closed, named set: stand, walk-away, reach-up, hold-out, hold-with, lean-in, point.
- Test record, corrected: the first version ("A handoff isn't finished when you let go") FAILED. Simi did
  not understand "handoff", "tossed over" or the blank box. v06 ("Going on leave? Walk your teammate through
  the client file before you go", same client file in both panels) clarified it after four revisions. A
  cold-reader test is still UNVERIFIED, so no claim that readers understand it.
- OPEN CONFLICT, not resolved: this grammar says no faces, clothing or gender cues. Simi's Dec 10 Type A
  rulings (brand/design-rules.md, "What Simi changed on the Type A Woman drawings" rule 2) tell characters
  apart by hair, tie and dress when WHO is speaking matters ("he says / she says"). Neither replaces the other
  yet. Working reading to test with evidence: neutral figures when the point is a behaviour anyone can do;
  differentiated figures when the point depends on who the person is. Simi decides.

## 6d. Sand or charcoal: pick the ground by what the graphic does (2026-12-19)
Both grounds are house grounds (`m-light` sand #F5F0E6, `m-dark` charcoal #292826, tokens in
`registers/keel.css` + `modes.css`). Neither is the default and they do not alternate. Choose per graphic:
| Lean charcoal when | Lean sand when |
|---|---|
| It is a DRAWN device page: figures, marks, few words (KL3: drawn pages flip dark) | It is READING matter: paragraphs, a long argument, a source note to read |
| The pastel accent must CARRY meaning (pink 9.15:1 on charcoal, 1.42:1 on sand) | Many small numbers, hatching or thin strokes that must read exactly (ledger) |
| It needs to stand out among neighbouring light graphics in a set | Print or the PDF guide (ink cost, page-to-page continuity) |
Surface hint, NOT locked (visuals.md §12 "activation rule" is still open): someone else's feed leans
charcoal, Simi's own page and PDFs lean sand. Make the comparison and let Simi rule; do not pick by feel.
Construction rules on charcoal (each one failed once on 2026-12-19 and was fixed):
- Text sitting ON a pink fill always uses `--r-on-accent`, never `--r-ink` (ink flips to bone on charcoal).
- The highlighter swipe must cover the full glyph height (4–97%) when its text uses on-accent;
  the sand swipe (46–92%) leaves dark letter tops on charcoal.
- Lines drawn on a pink object take `--r-on-accent` too.
- Paper texture: `multiply` vanishes on charcoal; use `screen` at about 0.10.
- On charcoal the pink is louder, so ration it harder: one swipe, one filled object.

## 6e. Pink, periwinkle, butter: the lead accent is the pillar, not a mood (2026-12-19)
Canon already in the studio, applied here, no token changed: `visuals.md` §14 pillar code
(pink = culture, periwinkle = tech, butter = money) and the `.m-pink / .m-peri / .m-butter` lead-accent
classes in `registers/modes.css`.
- Pick the LEAD accent by the lesson's pillar. Money lessons (the ledger, the FICO hub) lead butter;
  tech/AI lessons lead periwinkle; work, culture and people lessons lead pink.
- One lead accent per graphic. accent-2 / accent-3 appear only when the content has a real second series
  or category that needs telling apart (e.g. two kinds of cost), and then keyed. Never as decoration,
  never all three for variety.
- On sand, every pastel is too light to stand alone (pink 1.42, periwinkle 1.75, butter 1.13:1), so a
  pastel fill always gets an ink keyline (VE1b cream law) and its meaning is also carried by shape or label.
- On charcoal the same pastels carry real value (9.15 / 7.41 / 11.52:1), but any text or line ON the fill
  must use `--r-on-accent` (ink on pink 10.22, periwinkle 8.28, butter 12.87:1).
- A highlighter swipe in butter on sand is nearly invisible as a cue (1.13:1): prefer it on charcoal, or
  let the keyline/circle carry the emphasis on sand.
- Template status: `worked-ledger` is sand-only until its numbers switch to `--r-on-accent`
  (charcoal render 2026-12-19: bone numerals on butter about 1.1:1, missed by audit.mjs).

## 7. Check meaning and legibility before showing
1. Takeaway test passes with the title alone plus the figure.
2. audit.mjs at the declared surface: 0 hard fails (text overflow and font floor are the usual ones).
3. Look at the PNG at decision size; no clipped notes, no arrows crossing a neighbour, no orphan title word.
4. Render in KEEL and DATUM; the relationship must survive the register swap.
5. Run the refusal case (bad data / unsupported claim) and confirm it refuses.

## Known gaps found in the pilots
- DATUM ink-soft (#6d766f, 4.09:1) trips audit's soft contrast check on small text. The register says "large or bold only"; templates should not use ink-soft below 18px in DATUM.
- pdf-guide has no glyph floor in the surface taxonomy; audit falls back to the 15px poster floor.
- templates.mjs labels register-switchable templates as "legacy .canvas".
- Walona Handraw (closest available match to the Visual MBA marker caps) is not in audit's KEEL font allowlist; adopting it needs Simi's ruling.
