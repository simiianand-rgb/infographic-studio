# Device shelf — 54 devices, 6 laws
Generated from `bible-data/Infographic-Bible_Kleon-Extraction_v1.json` (`device_shelf`). Do not hand-edit; regenerate with `make-device-shelf.py`.
**Read this before you open `templates/`.** SKILL.md step 3b: the shelf holds more moves than the template folder does, and each `device` line is written so you can execute it without seeing the source image. A device with no template is normal — building it into one is a small job inside the run.
`intent` codes are the A1–D7 taxonomy in `visuals.md` §1 and `bible-data/Infographic-Bible_Intents_v1.json`.

## Laws
These constrain every device below.

**KL1 · Emphasis in a mono-weight hand is underline, size or ground - never weight.**

A Sharpie has one weight. Every stress in 27 images is carried by an underline, a size jump, or a ground flip. Consequence for our templates: a hand layer must not fake bold.

**KL2 · The underline is the hand register's italic - titles of works are underlined.**

Typographic convention preserved inside handwriting, not abandoned by it.

**KL3 · The ground flips by page FUNCTION, not by taste.**

Observed, n=3 plus the wider set: drawn device pages run white-on-black; pages carrying typeset reading matter and the back-of-book action list run black-on-white. Hypothesis, not yet a law - flagged rather than adopted.

**KL4 · Every photograph is high-contrast B/W inside a torn white frame.**

Confirmed across the closing pass. This is the method that lets a real photo join a drawn register instead of fighting it.

**KL5 · The claim is drawn; the argument is typeset.**

Generalises K42 and settles the KEEL port question.

**KL6 · Structure is demoted with a THIRD VALUE, not with a thinner stroke.**

The corpus is achromatic in HUE, but not two-tone. Where wiring would compete with content, the connectors are drawn in mid-grey while the content stays full-strength bone. This is the value law of visuals.md §6 arrived at from the other direction: fidelity and value carry the role, and a hierarchy needs three steps, not two. Corrects the earlier 'entirely achromatic' note, which was true about hue and misleading about value.

## Devices

Status counts: BUILT 8, FOUND 45, PARTIAL 1

| id | device | intent | status | template here |
|---|---|---|---|---|
| `K1` | **Struck-through pair** — Kill the old phrase with a hand X and set the new one plain beside it | A2 A3 | BUILT | — |
| `K2` | **2x2 quadrant** — Hand axes with arrowheads, four labels, no legend | A5 | BUILT | — |
| `K3` | **Node map** — Hand ellipses, every left node joined to every right | C5 | BUILT | — |
| `K4` | **Decision flowchart** — Yes/no branches looping back to the question | C3 | BUILT | — |
| `K5` | **Checklist** — Hand-drawn empty boxes under an underlined header | D5 | BUILT | — |
| `K6` | **Escalating polygon series** — Sides increase one at a time, one idea to infinity | C1 | BUILT | — |
| `K7` | **Type as the entire image** — One passage, all-caps lettering, wide leading, nothing else on the card | D4 | FOUND | — |
| `K8` | **Substrate as punchline** — Photograph the crumpled or torn paper; the format is the joke | D1 | PARTIAL | — |
| `K9` | **Callback panel** — Four panels where panel 4 repeats panel 1 | D7 | FOUND | — |
| `K10` | **Hatched texture as value** — Dense hand-hatching does the work colour normally does | — | FOUND | — |
| `K11` | **Hand-torn border** — Rough white frame around a black-ground panel | — | FOUND | — |
| `K12` | **Mix-and-match branching** — Gather branches, recombine them, outputs unknown | C5 C2 | FOUND | — |
| `K13` | **Blackout / erasure** — Black out the page; the surviving fragments are the message | PROPOSED | FOUND | — |
| `K14` | **Halftoned photo in a torn frame** — Push the photo to high-contrast B/W and give it a rough deckled border so it joins the ink register instead of fighting it | D3 | FOUND | — |
| `K15` | **Numbered circle chapter marker** — A circled numeral sets position in the argument before the claim is read | C9 | FOUND | — |
| `K16` | **Two-node feedback loop** — Two phrases, two curved arrows, no branch and no exit - the point is that it never ends | C2 | FOUND | — |
| `K17` | **Hand-ruled comparison table** — Two columns, N rows, hand rules, one concept per row - scales contrast past a single pair | A1 | FOUND | — |
| `K18` | **Annotated photograph** — A real photo in a torn frame with hand arrows and lettered labels pointing INTO it | D3 | FOUND | — |
| `K19` | **Photo with lettered caption** — Torn-frame photo, hand caption below | D1 D3 | FOUND | — |
| `K20` | **The scribble glyph** — A dense scribble ball stands for mess, noise, confusion | — | FOUND | — |
| `K21` | **Real stationery substrate** — Photograph ruled loose-leaf or a spiral pad and letter on it; the ground itself is the artifact | D1 | FOUND | — |
| `K22` | **Attributed quote card** — Hand-lettered quote plus an em-dash attribution - the source is always visible | D4 | FOUND | — |
| `K23` | **Looping numbered list** — Step 3 sends you back to step 1 - a list that is secretly a cycle | C1 C2 | FOUND | — |
| `K24` | **Repetition block** — Write one sentence sixteen times, chalkboard style - repetition as emphasis and as joke | D7 | FOUND | — |
| `K25` | **Branching lineage map** — START at the base, arrows branching upward to portraits, each branching again | C5 C4 | FOUND | — |
| `K26` | **Annotated arc curve** — A hand line with a labelled point at every inflection, dipping to a named low then recovering | C6 C7 | FOUND | — |
| `K27` | **The asterisk generalizer** — Title the frame with the narrow, concrete case, then footnote the two nouns with '* OR ANYONE ELSE / ** OR ANYTHING ELSE'. The reader learns the specific version, then gets told it was the general law all along. | A1 D5 | FOUND | — |
| `K28` | **Sentence-sandwich photo** — Hand-letter the question ABOVE the photo and the answer BELOW it, so the image is the middle term of a sentence rather than an illustration of one. | D6 D3 | FOUND | — |
| `K29` | **Shared pivot node** — Two inputs, two outputs, and instead of four labelled arrows, cross the paths through ONE small labelled ellipse ('BUT') that carries the whole reversal. | A1 C3 | FOUND | — |
| `K30` | **Word-math stack** — Set the claim as arithmetic - term, plus, term, a hand rule doing the work of the equals, result. Strongest when the result word literally contains the operands (ORDINARY + EXTRA ATTENTION = EXTRAORDINARY). | A3 D2 | FOUND | — |
| `K31` | **Pattern inheritance** — Give each input one distinct hatch (horizontal stripes, vertical stripes); draw the output wearing BOTH hatches superimposed as a grid. Combination shown, not asserted. | D2 C2 | FOUND | — |
| `K32` | **The gap is the subject** — Draw two masses in the ink colour, label each, and leave the GROUND between them empty. The unlabelled space is the argument; a small figure at one edge sets the scale. | B1 C7 | FOUND | — |
| `K33` | **Counted loop with an escape** — Two nodes, the same edge drawn N times and numbered 1..N, N nested return arcs of growing radius, and one arrow that leaves the system entirely to a terminal statement. | C2 C1 | FOUND | — |
| `K34` | **Convergence on one terminal** — Branch as many times as the situation deserves, then route every leaf into a single terminal box. The claim is that the branching never changed the outcome. | C3 | FOUND | — |
| `K35` | **Strike on the frame** — Put the strike inside the QUESTION or the TITLE, not in the content - X out one word of the header and write the replacement above it, and the whole chart changes subject without redrawing a single box. | A3 | FOUND | — |
| `K36` | **Reorder, don't replace** — Strike the cliche, then build the replacement out of the cliche's OWN words in a new order (PLAY IT SAFE -> MAKE IT SAFE TO PLAY). | A3 | FOUND | — |
| `K37` | **Struck vocabulary column** — Left column of struck words, right column clean, six rows - a whole lexicon swapped at once. Two rows may collapse into one replacement (WEEKS + MONTHS -> MOON PHASES). | A1 A3 | FOUND | — |
| `K38` | **Operator on the rule** — Draw the comparison operator as a circled node sitting ON the vertical divider ('VS.'), between the two column heads, so the header states the frame and the rule carries the operator. | A1 | FOUND | — |
| `K39` | **Empty lens, caption from outside** — Leave the venn overlap EMPTY, run a leader arrow into it from below, and hand-letter the name outside the circles - where the caption can also undercut the diagram ('IF YOU'RE LUCKY.'). | A5 D4 | BUILT | — |
| `K40` | **Object off the curve end** — Two hand axes, one rising curve, and a drawn object flying off the arrowhead that makes the axis word literal (a plane on DISTANCE vs INSIGHT). | C6 | FOUND | — |
| `K41` | **The glyph rule** — Replace the horizontal rule under a title with a row of tiny drawn pictograms that state the subject (sun, planets, moons under COSMICOMIC PERSPECTIVE). | C9 D2 | FOUND | — |
| `K42` | **Drawn headline over typeset body** — Set the claim as an oversized brush-lettered headline and the argument beneath it as ordinary justified serif. The hand does the shout, the machine does the reasoning. | C9 D4 | BUILT | — |
| `K43` | **The margin voice** — Photograph the artifact, then hand-letter the framing line OUTSIDE it, on the ground, rotated to the margin with an arrow pointing in ('SOME NOTES TO MYSELF ->'). | D1 D3 | FOUND | — |
| `K44` | **The placeholder** — Leave the specific unfilled so one artifact serves every reader: a literal variable in a diagram's copy ("A BOOK ABOUT X"), or a ruled blank in a written artifact ("DEAR ______," and an unsigned sign-off). The blank is what makes it a template. | C3 | FOUND | — |
| `K45` | **Inverted balloon pair** — Two speakers in one panel; one balloon solid black with white lettering, the other solid white with black lettering. The ground flip carries the opposition - no labels, no tails needed to tell them apart. | A1 D7 | FOUND | — |
| `K46` | **Situation-first swap table** — Three columns: WHEN (the trigger), INSTEAD OF (the wrong sentence, in quotes), TRY (the replacement, in quotes). Four rows. The quotes matter - these are things a reader will actually say out loud. | A1 D6 | FOUND | — |
| `K47` | **Bibliography as venn** — Draw the topic circles overlapping, then fan arrows OUT of each to hand-lettered author-and-title pairs, titles underlined. The reading list becomes a map of the argument. | D3 A5 | FOUND | — |
| `K48` | **Brace as group label** — A wide hand-drawn brace under N figures, with one word beneath it naming what the group is | C4 | FOUND | — |
| `K49` | **Role-relabel** — Draw ordinary objects, then label them with a borrowed vocabulary from another domain (clock = THE SCRIPT, desk = THE PROPS, floor = THE STAGE). The metaphor lives entirely in the labels. | D2 | FOUND | — |
| `K50` | **Terminal self-reference** — Make the last item of the list refer to the list itself ('MAKE DUMB LISTS') or carry the ask ('SIGN UP FOR MY FREE WEEKLY NEWSLETTER AT:'), so the form self-deprecates or the CTA inherits the list's momentum. | D5 | FOUND | — |
| `K51` | **Portrait credit** — Credit the source by DRAWING them: portraits of the named people joined by a plus sign under the claim, each captioned with a first name in the same hand. | D3 D4 | FOUND | — |
| `K52` | **Repeat the clause, swap one word** — Write the sentence, then write it again almost identically and change ONE word, underlining the word that changed. The reader performs the comparison, and the delta is the whole claim ("to feel the way you FELT" against "to feel the way you WANTED to feel"). | A3 D4 | FOUND | — |
| `K53` | **Quote as checklist** — Take a borrowed quotation, break it into its verbs, put a hand-drawn empty box in front of each, and keep the em-dash attribution at the bottom. The quote stops being admired and starts being done. | D5 D4 | FOUND | — |
| `K54` | **The diegetic sign** — Put the claim ON an object inside the drawing rather than on the canvas: a protest sign, a banner, a placard held by a character. The words stop being a caption and become something somebody in the picture is demanding. | D4 D2 | FOUND | — |

## Ruled NOT a device (2)

Kept so nobody re-decodes them hoping for a move.

- {'src': '4.24.23', 'why': 'title fragment'}: title fragment
- {'src': '4.34.06', 'why': 'instance only. Conditional header plus two numbered steps is the D5 list family already covered by K5; it fails the 17b test because our numbered-list template does this job today. Kept as evidence for law KL1 (underline as the only stress in a mono-weight hand).'}: instance only. Conditional header plus two numbered steps is the D5 list family already covered by K5; it fails the 17b test because our numbered-list template does this job today. Kept as evidence for law KL1 (underline as the only stress in a mono-weight hand).
