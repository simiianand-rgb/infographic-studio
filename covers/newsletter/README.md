# NEWSLETTER COVER LIBRARY — engraved register

**What this is.** Finished, reusable cover art for **Simi's Substack newsletter**. Surface S2, link-preview
shape. Every file here is generated art in one register and is available to any future piece, not just the
one it was made for. Ten are usable. Five are kept in `_rejected/` because *why* they failed is the useful part.

Started 2026-08-26 for "sam altman changed his mind about ai (here's what it means for you)" (COV-01 to
COV-06), extended the same day for the Gen Z loneliness piece (COV-07 to COV-10).
Only ONE gets used per piece. The rest are inventory.

---

## THE REGISTER — engraved, one accent, no words

Decoded as **DEV-19** from the Codie Sanchez corpus, then built KEEL-native. Her skin was never copied;
only the move was taken.

- 19th-century steel-engraving illustration, fine crosshatched line work
- Ivory paper ground `#F5F0E6`
- **Entirely monochrome black ink EXCEPT one object in baby pink `#F6BCD2`**
- **Zero text.** No letters, no numerals, no signage. The title does the words
- The pink object must carry the whole argument. If you can remove it and the picture still means the
  same thing, the accent is decoration and the cover has failed

## THE CONCEPT LAW — the thing that separated round two from round one

Round one produced four calm, beautiful illustrations OF a concept. Simi's verdict: *"I don't like any of
these... it wouldn't invoke my attention."* Round two, same style, changed one thing and all four landed.

> **A cover needs a WRONGNESS the viewer has to resolve. Not a depiction of the idea, a violation of
> expectation.** Sand that will not fall. A finish line walking away. A ladder missing its middle.
> A machine full of people going nowhere.

**The test, before generating anything:** does a stranger do a double-take, then work out why?
If the image simply *illustrates* the argument, it is a diagram with better rendering, and it will not
earn a click.

**Second law: the cover must not repeat the title.** If the headline names a person, the image is about
everyone else. Inversion 10 in `title-factory`.

## THE PROMPT RECIPE — reproducible

Model `recraft_v4_1` · `aspect_ratio 16:9` · `resolution 2k` · `model_type standard`
`colors ["#F6BCD2"]` · `background_color "#F5F0E6"`

Prompt skeleton:
> Antique 19th-century steel engraving, fine crosshatched line work on ivory paper, entirely monochrome
> black ink EXCEPT one element in soft baby pink. Scene: **[the violation of expectation]**. The
> **[single object]** is the ONLY pink element; everything else is black ink on ivory. No text, no
> letters, no numerals, no signature, no artist mark, no watermark. Bold silhouette that reads clearly
> at small size. Wide editorial composition.

**Two negative prompts that are not optional**, both learned by getting them wrong:
- `no signature, no artist mark` — the model otherwise adds a convincing fake engraver's signature.
  Publishing that is publishing a false attribution.
- `bold silhouette, reads at small size` — a cover is decided in an inbox at roughly 400px.

---

## THE LIBRARY

| File | The violation | The pink object | Carries | Reuse it for |
|---|---|---|---|---|
| **COV-02** moving finish line | runners sprint while two calm men walk the finish ribbon further away | the ribbon | the deadline moves, and whoever moves it is unhurried | manufactured urgency · goalpost-shifting · any "you were never going to arrive" piece. **Chosen for the Altman piece** |
| **COV-01** frozen hourglass | the sand is not falling | the suspended sand | time that refuses to run | stalled timelines · waiting · the pause nobody admits to. Beautiful, but the gag needs explaining |
| **COV-03** treadmill | a vast machine full of people going nowhere | the belt | effort without motion | busywork · productivity theatre · credential treadmills |
| **COV-04** broken ladder | the middle rungs are missing, climbers cannot cross | the gap | the route was never continuous | broken career ladders · missing entry rungs · seniorisation |
| **COV-05** still pendulum | a blank clock face, a dead-still pendulum, a person working on regardless | the pendulum bob | an instrument that tells you nothing | measurement that has stopped meaning anything · metrics theatre |
| **COV-06** the queue | a crowd waits at a closed ceremonial door while an open one stands unnoticed beside it | the open door | the gate is real, the queue is optional | gatekeeping · permission · the moat and the drawbridge |
| **COV-07** bell jars | a square packed shoulder to shoulder, every person sealed inside their own glass cloche | one jar | maximum proximity, zero contact | loneliness · parasocial life · connection that does not touch · atomisation. **Chosen for the Gen Z loneliness piece.** Ships cropped as `COV-07_bell-jars_1200x630.png` |
| **COV-08** switchboard loop | an exchange hall where every operator's cord plugs back into their own headset | the cords | connection that terminates in the sender | self-broadcast · algorithmic feeds · talking to an audience of you. Beautiful, but like COV-01 the gag dies at 400px |
| **COV-09** empty gowns | a full ballroom where every partner is a gown with nobody inside it | the one gown that is occupied | dancing with people who are not there | parasocial attachment · one-sided relationships. **Accent caveat below** |
| **COV-10** shattered jar | the same sealed crowd, but one jar stands broken open and empty | the empty broken jar | somebody is missing, and nobody around them has moved | the same lane as COV-07, for a piece that ends with an exit rather than a diagnosis. **The accent-correct sibling of COV-07** — see the third law. Ships cropped as `COV-10_shattered-jar_1200x630.png` |

**COV-07 vs COV-10 — pick by where the essay lands.** Same crowd, same register, opposite last beat.
COV-07 marks a person, so it says *you are in one of these*: correct for a diagnosis with no way out.
COV-10 empties a jar, so it says *one of us is gone*: correct when the piece ends on an exit, and it is
the one that passes the deletion test cleanly. COV-10 obeys the accent law better; COV-07 implicates the
reader harder. That is a real trade, not a ranking.

### `_rejected/` — kept because the failures teach

| File | Why it died |
|---|---|
| `opt1-two-clocks` | The accent rendered as an **amorphous pink smear** instead of clock hands. The accent must be a legible OBJECT. A shape the eye cannot name reads as a printing error |
| `opt2-the-rush` | Calm-person-while-others-rush is a **stock trope**. Engraving does not rescue a cliché, it just makes it a well-drawn one |
| `opt3-dance-card` | A packed dance card held in a deserted ballroom. The concept is sound and may be worth another run, but the model **wrote handwriting on the card**, and this register is zero-text. `no text, no letters` in the prompt does not hold when the pink object is itself a thing people write on. Do not make the accent a page, a card, a sign or a screen |
| `opt4-shattered-shards` | Same shattered-jar idea, but with the glass drawn as flying shards. **Shards are not an object.** At 400px the pink collapses into a starburst splash and reads as a comic-book impact effect, which is the `opt1-two-clocks` failure wearing a different costume. Break the jar by taking a bite out of a jar that is still standing |
| `opt5-shattered-reaching` | A freed figure reaching through the break toward a still-sealed neighbour. Two failures at once: the pink rendered as a flat vertical slab rather than glass, and the gesture **reads as contact succeeding**, which inverts the argument. A reaching hand is read as hopeful unless the thing stopping it is the most legible element in the frame |

### THE THIRD LAW — the accent must be the argument, not the protagonist

COV-07 and COV-09 both put the pink on *one member of a crowd*, which is the weaker form. Test it by
deletion: remove the pink from COV-02 and the finish line stops moving, so it is load-bearing. Remove it
from COV-07 and the crowd is still sealed in glass, so the pink is doing reader-implication (turning
*them* into *you*) rather than carrying the idea. That is a legitimate second job and it is why COV-07
still ships, but reach for it second. **The stronger accent is the violation itself** — the ribbon, the
belt, the suspended sand. If the accent can only be a person, ask whether the violation is fully drawn yet.

COV-09 shows the failure mode of getting this backwards: the pink landed on the one *occupied* gown, so
the accent marks the single real connection instead of the absence. Beautiful picture, inverted argument.

---

## BEFORE ANY OF THESE SHIPS

1. **Crop to 1200×630.** Source files are 2688×1536. On COV-02 the crop is load-bearing: keeping both the
   crowd and the two calm men is the whole joke, so it must be a wide centre crop
2. **Check for a fake signature** in the lower corners and clean it if present (COV-05 has one)
3. **View it at ~400px** before calling it done. That is where the decision happens, not at full size
4. Register the chosen one in the piece's visual ledger
