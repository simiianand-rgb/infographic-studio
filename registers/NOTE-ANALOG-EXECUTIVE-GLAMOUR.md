# Analog Executive Glamour — provenance note (NOT a registered register)

Status as of 2026-12-07: **proposed, unratified, not in the Bible.** Used by one artifact
(`scripts/dossier_rail.mjs`). Do not extend it to anything else until Simi rules on the
question in §4.

## 1. Where the name comes from

Simi's own. It is the title of a board in Eden:
`moodboard, b-roll ideas, text styles › Analog Executive Glamour · Brand Aesthetic`
(board `feb0069d-740a-47d6-8c14-1af07b8a83fb`, 53 images, no captions).

Second source board, same parent:
`Retro-Future Operator · Proof & Product › 04 · Interfaces, Type & Graphic Systems`
(board `38d6ee92-241b-4f0b-95db-9286927bfa35`, 9 images, each captioned by Simi).

## 2. The palette is MEASURED, not chosen

One image on the Analog Executive Glamour board is a poster titled "The color archive,
Autumn 2026" that prints its own hex codes beside each swatch. Those are the values used:

| Token | Hex | The poster's own name | Job here |
|---|---|---|---|
| `--red` | `#490B0C` | SCEPTRE RED | ground |
| `--bone` | `#F3E5C2` | TRANSPARENT YELLOW | card surface |
| `--ink` | `#1D120E` | JAVA BROWN | card type |
| `--soil` | `#462E24` | POTTING SOIL | spec line, rules |
| `--peri` | `#A48CD4` | (the poster labels it CERULEAN BLUE; it is a periwinkle) | the live card, rationed |

Nothing in this palette was eyedropped from a photo or invented to taste. If one of these
changes, say which image it now comes from.

Worth noting: `#A48CD4` sits two steps from KEEL's `--r-accent-2` `#AAB4F6`, and `#F3E5C2`
two steps from KEEL's paper `#F5F0E6`. The bridge between the two worlds is real.

## 3. The devices, each traced to an image

| Device | Source image |
|---|---|
| Folder tab on each card | "The color archive" poster — it stacks six labelled things on tab logic, no grid |
| Oversized card number | "Made in 1979 Poster System" — Simi's caption: *large-number hierarchy, stripes and modular label logic* |
| Mono spec line at card base | "VHS Technical Specimen" — Simi's caption: *a familiar artifact rendered as a labeled technical specimen* |
| Grain over everything | every surface on the board is textile, newsprint or film; a flat fill loses the register |
| Redaction as the withholding device | two images on the board are blank cream rectangles standing where information should be: the card held over a face, the empty sheet in the typewriter |

The redaction mechanic is the load-bearing one. It is not a styling of blur, it is a
different statement: blur says out of focus, a bar says withheld. It also survives
Instagram's encoder, which blur at this type size does not.

## 3b. Three devices fused from the Natalie Dawson teardown (2026-12-07)

Source: `youtube.com/watch?v=VY0r0WV0GAQ`, decoded by driving the watch page directly
(yt-dlp is ~14 months stale on this machine and 403s). 23 overlay runs were located by
luminance-scanning the video into a 64x36 canvas, not by guessing timestamps. Evidence
frames in the teardown artifact.

| Her device, measured | What shipped here | Why it is not a restyle |
|---|---|---|
| ~4s camera push to each node, `easeOutCubic`, no overshoot | `setTravel(from, to, t)` lerps scale and translate across N frames | Her camera moves over a radial mind map; ours moves over a numbered grid, so the same easing reads as a filing cabinet rather than a brain |
| Full-frame instruction card she cuts to while teaching | the `swap` frame: hand on top, quoted line below | Her two voices are one face; ours are two of Simi's own licensed faces, Casual Human for the instruction and Editorial Today for the quote, never crossed |
| Last few words of a line dropped to grey | `~` in any item or quote dims everything after it | Her best small move. One line of CSS, and it is what makes a redacted card read as a sentence rather than a label |

**Layout ruling (Simi, 2026-12-07): GRID, not radial.** Her radial map says one mind, many
branches. A grid says a catalogue, methodically kept. Both are true of Simi and they are
different videos; she chose the catalogue.

**The strategic reason the ground is oxblood.** Her skin is cream paper, a warm serif and a
hand annotation. That is almost exactly KEEL. Building this in cream would put the same
look in front of the same audience on the same topic in the same month, which is imitation
with a paint job (`visuals.md` §17c). The oxblood ground is what makes the fusion legal.
This is the argument for option 1 in §4 and it should be weighed there.

## 3c. Landscape is the default surface, and the pipeline is editor-agnostic (2026-12-07)

**Simi's ruling: horizontal.** The reference execution is a YouTube video, so the rail's
home surface is S4 at **1920x1080**. 9:16 at 1080x1920 is kept as the Reel cut and selected
with `"aspect"` in the config; the output folder carries the tag (`rail_<slug>_16x9`) because
the two are different videos, not two takes of one.

What actually changes between them is **not the cards**. The grid lives in its own
coordinate space and the camera scales it to fit, so card size, gaps, type and the whole
register survive the rotation untouched. What changes is the chrome, and one number:

| | 16:9 | 9:16 | why |
|---|---|---|---|
| frame | 1920x1080 | 1080x1920 | the surface |
| header | 48px pad, 56px display, wraps at 31ch | 92px pad, 76px display, wraps at 15ch | landscape has vertical to spare nowhere and horizontal everywhere |
| card height | 452 | 356 | a single row of portrait-proportioned cards leaves a landscape frame half empty |
| camera `fill` | 0.86 | 0.46 | **the limiting dimension differs.** Portrait is width-limited, so a high fill crops the neighbours into slabs. Landscape is height-limited with one card's height to fill, so the portrait value barely pushes at all and the arrival stops reading as an arrival |

**The real constraint is neither number.** It is that about three neighbours stay visible at
the arrival, because that is the "more is coming" signal and it is the whole mechanic. If
`fill` is changed, look at a card frame and count them. That rule is written at the top of
`dossier_rail.mjs` rather than here, so whoever changes the number reads it.

### The pipeline is editor-agnostic on purpose

Simi uses CapCut as well as Edits, so nothing downstream of the renderer may assume an
editor. Three artifacts come out of one command (`scripts/rail.sh <config.json>`):

- **`<slug>.mp4`** — the drop-in. One clip, timing already baked, H.264 1920x1080.
  CapCut, Edits, Premiere and Resolve all take it identically. Built by
  `scripts/seq2mp4.swift` on AVFoundation, **not ffmpeg**, which is not installed on this
  machine and would otherwise be a required install step in the pipeline.
- **`cuts.csv`** — every frame's in, out and duration in both seconds and timecode, for
  re-timing by hand or feeding another tool.
- **the numbered PNGs** — the raw material, if an edit needs to be rebuilt.

Durations are a property of the frame's KIND (`establish` 2.6s, `travel` 0.13s, `card` 3.0s,
`swap` 2.6s), so a 5-point video and a 26-point video are timed by the same four numbers and
neither is timed by hand. **The travel figure is short on purpose.** Three still frames cannot
make a four-second camera move; they make a three-step stagger. The honest move is to run the
stagger fast enough that it reads as a snap-push, rather than slowing it down and getting
three visible jump-cuts while claiming it is her camera.

## 3d. Her typography, identified; her overlay system, measured (2026-12-07)

**Simi's ruling: use Natalie Dawson's display serif.** Done. `--display` in
`scripts/dossier_rail.mjs` is now **Cormorant Garamond at weight 600**, served from
`assets/fonts/cormorantgaramond_var.woff2` (one variable file, 300-700, SIL OFL, free).
Editorial Today remains the register's body serif everywhere else; **this swap is scoped to
the rail** and is the second deliberate deviation recorded here.

### How the serif was identified, so nobody re-litigates it from memory

Not recalled, measured. Native 1080p frames were captured by driving the watch page, the
word `think?` was magnified out of the video's own pixels, and twelve candidates were
rendered at matched size and compared. The discriminators:

- **Angled wedge head serifs** on `h`, `i`, `k`, `t`, pointing up and left. This alone rules
  out Playfair Display, Prata, Bodoni Moda, Libre Bodoni and Antic Didone, all of which have
  flat horizontal head serifs.
- **The question mark** starts as a hairline, swells through the hook and ends on a sheared
  thin terminal above a round dot. Cormorant's exact `?`.
- **Small x-height against tall ascenders.** Playfair and the Bodonis are far wider in the
  x-height.

**The script face is NOT identified and must not be guessed.** Twelve Google script faces
were tested against her `Instead of` and none is close, Caveat included. It is a thick
dry-brush signature with a hooked capital `I`, long flat `t` crossbars that carry into the
next letter, and an `f` whose descender hooks left with no top loop. That puts it in the
commercial brush-signature category where several hundred near-identical faces exist, and
naming one would mean paying for the wrong file.

### Her overlay system is TWO things, and only one of them is a graphic

Measured off the frames, not described from impression:

| | Full-frame card | Over-footage line |
|---|---|---|
| ground | `#F5F5F5` to `#F8F8F8`, ~97% of frame | her own footage |
| ink | `#000000` at the stroke core | white |
| tail grey | `#484848` | same device |
| type size | ~96px at 1080p, so **8.9% of frame height** | the same |
| leading | ~144px, so **1.5x** | single line at a time |
| position | centred, optically | centred, baseline at ~93% of frame height |
| script size | ~45% of the serif, ~110px above it | not used |

**The second row is not a graphic. It is captions.** Three separate frames catch her text cut
mid-word (`point o`, `decision to mo`, `emotion`), which a placed graphic can never do. The
lines are generated from her speech and revealed word by word. That is why the effect reads
as expensive: her subtitles are set in her display serif instead of a caption font, and
nothing else is doing the work.

**Consequence for tooling.** The full-frame cards are static artwork and Canva builds them
perfectly. The over-footage lines cannot be built in Canva at all, because Canva has no
speech-to-caption engine; they are a caption STYLE in the video editor. Anyone who tries to
hand-place those lines in Canva is rebuilding a caption track by hand, once per video.

## 3e. Both halves BUILT, and what each one cost (2026-12-07)

Simi's ruling, given twice: build the card set to match hers exactly so it can be saved as
a template. The argument against (a register one hue from its reference is imitation with a
paint job, §3c) was put to her once and she overrode it. It is recorded, not re-argued.

### The card half: `scripts/dossier_cards.mjs`

A config of cards in, one full-frame PNG out per card, plus `cards.json`. Separate from
`dossier_rail.mjs` because a card is a single held frame with no before and no after, so it
wants a flat config with no travel and no reveal state. The spec is the §3d table, with
every number marked (M) measured off her frames and (C) chosen where no measurement exists.

**The short-side rule, which is the one transferable idea here.** Her type is 8.9% of frame
HEIGHT on a 16:9 card, where the height IS the short side. The two readings only diverge
when you cut a Reel: 8.9% of 1920 is 171px, a poster, not a card. Sizing off the SHORT side
holds the physical type size identical across every aspect, and that is what actually makes
a card set read as one set.

**Verified, not assumed.** Rendered card type measures em = 95.4px against a 96px target,
computed from the font's own glyph bounds (`ymax` of `Spkitl`, `ymin` of `pgy`, span 1.006
em) rather than from an eyeballed cap height.

**Two faults it was built to make impossible**, both of which bit on the first run:

1. `page.setContent()` renders a `file://` stylesheet-linked page at an `about:blank`
   origin, so Chrome blocks the stylesheet and the whole card set comes out in a fallback
   serif, reporting success. The first card set shipped wrong this way. The script now
   writes each page to disk and `goto`s it, the way `dossier_rail.mjs` always did, and then
   **asserts `document.fonts.check("600 96px 'Cormorant Garamond'")` and throws** if the
   face did not arrive. This is the same class of fault `audit.mjs` gates as `font-loaded`.
2. A line too long for the frame used to clip silently. The script now measures the card's
   `scrollHeight` against the frame and names the offending card. A line that does not fit
   a card is a writing problem, and saying so beats cropping it.

### The caption half: built in Edits, verified by frame capture

Cormorant Garamond SemiBold is imported into her Edits account (`listAccountFonts` resolves
it). A caption track was generated and styled to the §3d spec: white, centred, em at 8.95%
of frame height (measured back off a captured frame), baseline at 93%, word-by-word reveal,
no box, no outline. Reference project: **Dossier Rail — caption style (Cormorant 600)**.

**Four things Edits does that will trip anyone repeating this:**

- **Caption font size auto-fits.** Setting `size: 40` came back as `13.33`. Caption type is
  sized by SCALING THE ELEMENT, not by the size field. The working value is scale `3.08`.
- **Applying a caption style preset resets the font** back to the stock `IGUIBetav9-Heavy`.
  Order is forced: style, then font, then colour, then emphasis, then scale, then position.
- **`boxWidth` is refused on captions.** Line length is controlled by SPLITTING the caption
  into shorter phrases, not by widening a box. Her one-line-at-a-time look comes from short
  captions, not from a wide frame.
- **Scaling a caption moved it in TIME**, from 0.03s to 35.9s, silently placing it past the
  end of the video. Check `elements` after any transform on a caption.

**The font pack is split across two family names**, which `typecheck.py` flagged HARD:
`Cormorant Garamond` (400) and `Cormorant Garamond SemiBold` (600) declare different
families. In any desktop app — Edits, CapCut, Canva — you must pick the family literally
named **Cormorant Garamond SemiBold**. Picking `Cormorant Garamond` and pressing bold gives
a faux-bolded Regular, which is a different drawing. The web renderer is unaffected: it
serves the variable woff2, which covers 300–700 under one family name.

**What could not be saved by tool.** Edits has no MCP route to save a caption style to the
account; `listCaptionStyles` returns `saved: []` and no catalog kind accepts a write. That
last step is a click in the Edits UI, and it is the one thing standing between this and a
two-click caption on every future video.

## 4. THE OPEN QUESTION — do not resolve this without Simi

**This is not KEEL, and it is not a fourth register yet.**

KEEL is cream-dominant with oxblood as `--r-alarm`, an accent held in reserve. This is
oxblood-dominant with cream as the card. Same two colours, inverted hierarchy, different
world. The three registered registers are KEEL, DATUM and EMBER (`CLAUDE.md`), and
"never blend two registers in one artifact" is law.

So one of these has to be true, and only Simi says which:

1. This is a **fourth register**, gets a name, a `registers/*.css`, a gate, and a Bible entry.
2. This is **a KEEL variant** (a dark ground mode), and the palette gets reconciled to
   KEEL's tokens rather than kept as the poster's.
3. This is **a one-off** for video frames only, never touches a poster or a document, and
   stays exactly here.

Until then: this file is the record, the mechanics are NOT registered into the Infographic
Bible, and nothing else in the studio imports from it.

## 5. Known deviations from studio law

`CLAUDE.md` bans monospace labels and box-shadow on KEEL posters. Both are used here on
purpose: the mono spec line IS the VHS-specimen device, and the hard offset shadow is the
same construction as KEEL's own `--r-shadow` (`12px 12px 0`, no alpha). Those bans are
S3-poster law in the KEEL register; this is an S4 video frame in a proposed register. If
option 2 above wins, both have to be revisited rather than grandfathered.

`audit.mjs` has not been run on these frames and would fail them on those two rules. That
is expected, not a pass.

A third deviation, ruled by Simi rather than found: the display serif in the rail is now
Cormorant Garamond, her reference's own face, not Editorial Today. The argument against it
is in §3c and she overrode it knowingly. It is scoped to this artifact.

A fourth deviation, found on render and **now resolved (2026-12-07)**: Casual Human renders
the swap card's instruction in all caps. Input "Instead of" comes out "INSTEAD OF".
`fonttools` and `brotli` were installed and `typecheck.py` was run on the face. The verdict:

> `3. CASE — HARD — UNICASE: the lowercase is drawn as a capital. contours e/E=1/1, g/G=1/1.
> Titles and short labels only; never body copy, and never a long line.`

So the caps are the FACE, not a mapping fault, and the swap card's instruction line is a
legal use of it: a short label. The buy-check turned up a second hard finding that matters
more and had not been seen: **40 accented characters are mapped to the bare letter**, so
`é` silently renders as `e` with no missing-glyph box and no warning. **Never set a name or
a loanword in Casual Human.** That restriction belongs next to the `--hand` token, not in
this note alone.

No S4 gate exists in this studio. `audit.mjs` is canvas-shaped for S3 posters, `figqc.mjs`
wants drawn SVG figures, `datumqc.mjs` is the wrong register. Nothing in `scripts/` can
judge these frames, which is itself worth knowing before anyone claims they passed.
