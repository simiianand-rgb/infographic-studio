# Visual QA/QC scorecard v1

Registered 2026-12-19; revised the same day after an independent audit (audience, UNVERIFIED status, cold
reader, alt text, final export, data semantics, layout). Companion to `Device-Combination-Rules_v1.md`
(the why) and `visuals.md` §20. Run it twice: PREFLIGHT before drawing, REVIEW on the exported file.

## How to score
| Mark | Meaning |
|---|---|
| 2 | Clean, with evidence |
| 1 | Works with a visible flaw, with evidence and a fix |
| 0 | Fails, with evidence and a fix |
| N/A | The criterion cannot apply to this graphic (say why: e.g. no data, not a template) |
| **UNVERIFIED** | The check applies but has not been done yet. Never N/A, never counted as a pass |

- **Critical lines (✱) are gates.** A 0 on any critical line fails the graphic, whatever the total.
- **A critical line that is UNVERIFIED blocks "ready".** The graphic stays a draft until evidence exists.
- Total = points over scored lines only; report the UNVERIFIED count beside it, never hide it.
- **Maker's inference is not evidence of comprehension.** Only a cold reader (someone who has not seen the
  brief) can score R1. Never claim a reader will understand, remember or act on it without that test.
- Automated gates are evidence, not proof: `audit.mjs` misreads text on gradient highlights, and
  `figqc.mjs` reports "0 figures" on hand-drawn SVG. When a tool cannot see it, check by eye and say so.

## A. PREFLIGHT (before drawing)
| # | Criterion | 2 looks like |
|---|---|---|
| P0 ✱ | Audience, purpose, decision | Who reads it, where, and what they should know or do after; written down |
| P1 ✱ | Lesson | One sentence the reader will carry away, used as the title |
| P2 ✱ | Claim support | Every claim and number sourced or labelled invented/illustrative; no universal rule from one case |
| P3 ✱ | Picture owed | The relationship is something prose cannot show as fast (strip test) |
| P4 | Concrete context | A situation the reader recognises without a backstory; no unexplained names or jargon |
| P5 | Primary device | One structure chosen for the relationship; nearest rejected alternative logged with why |
| P6 | Supporting visuals from the first draft | Wherever a picture can show something the words cannot, the first draft already includes one that fits this lesson (accounts shown as cards, time as a line, a shared file between two people). Each explains, none decorates; the form varies by lesson. Not required: a different icon for every label |
| P7 | Emphasis target | Exactly one thing to point at, and which mark points at it |
| P8 | Set roles | Compared with the last 3: same ROLES and house grammar (what pink means, what a swipe means); structure, heading and ground chosen per lesson, not copied |
| P9 | Surface | Target surface declared (S1, pdf-guide, S3...) with its glyph floor, canvas and crop |
| P10 | Ground | Sand or charcoal chosen by Device-Combination-Rules §6d and the reason logged; comparison made when the call is close |
| P12 | Accent by meaning | Lead accent chosen by the lesson's pillar (§6e); any second accent encodes a real category and is keyed |
| P11 | Data semantics (if data) | Units, scale, baseline, denominators and the category-to-colour mapping decided before drawing |

## B. REVIEW (on the final export, at its intended size and crop)
| # | Criterion | 2 looks like |
|---|---|---|
| R0 ✱ | Final export | The actual PNG/PDF at intended size, crop, resolution and surface; not the HTML at a convenient zoom |
| R1 ✱ | Takeaway, cold reader | A reader who has not seen the brief states the lesson from the graphic alone. Maker can only mark UNVERIFIED |
| R2 ✱ | Truthful geometry | Lengths, areas, positions match the numbers; nothing exaggerated to be visible |
| R3 ✱ | Claims | Rendered words match P2; hedges present where the source hedges |
| R4 ✱ | No clipping or overflow | No text cut by an edge, spilling its box, or colliding with another mark |
| R5 ✱ | Legible at surface | Effective text size (source px × displayed width ÷ canvas width) meets the floor at EVERY width the piece is read at: desktop article column AND phone. A graphic that only scales down (no reflow) is checked at its narrowest width. A narrowed desktop window is an approximation; mark the phone UNVERIFIED until tested on a real device. Text that fails gets shortened, enlarged, or reflowed into stacked cards / live text, never squeezed |
| R21 ✱ | Ground legibility | On the chosen ground: ink, figures, small text, accent fills AND text on accent all readable |
| R6 | Relationship reads on sight | Who/what relates to what is unambiguous through position, pose, contact or arrow |
| R7 | Supporting visuals earn their place | Each adds meaning; none is decoration |
| R8 | Combination is intentional | Structure, emphasis and support each named in the header with its job |
| R9 | Hierarchy | Title, primary device, then notes; the emphasis lands on the lesson |
| R10 | Reading order | The eye's path follows the argument |
| R11b | Caption voice | Hand-written notes carry Simi's voice for this piece's purpose (on Substack: jokes, never descriptions; one specific human detail); no copy describes the figure itself; no two-beat parallel captions. Humor is chosen per purpose, never forced onto every graphic |
| R11 | Typography | Heading choice fits the lesson; no orphan word; label fonts for body |
| R12 | Whitespace and balance | Space is used on purpose: it groups, separates and gives the main device room; no cramped clusters or stranded dead zones. Even gaps are not the goal |
| R13 | Grouping and alignment | Related things sit together, shared edges and baselines line up, panels balance |
| R14 | Contrast and colour independence | Text contrast passes; meaning survives greyscale |
| R15 | Text on stroke | No label crossed by a line or arrow |
| R16 | Data semantics (if data) | Units shown, scale honest, denominator stated, colour mapping consistent and keyed |
| R17 | House grammar, not a copy | House marks used in their roles; nothing traced from a source |
| R18 | Set consistency and variety | Same roles and grammar as the set; differs from neighbours in structure, emphasis or ground for a reason |
| R19 | Provenance | Source or "invented/illustrative" stated once, quietly |
| R20 | Alt text and reading order (if published) | A text equivalent that carries the lesson and relationship, not a description of shapes; accessible order in HTML/PDF |
| R22 | Secondary surface (if it will ship there) | Re-exported at the second surface without losing the relationship |
| R23 | Register swap (templates only) | Rendered in DATUM; relationship survives |
| R24 | Refusal case (data templates only) | Bad input renders a refusal |

## C. Gates it plugs into
1. `node scripts/audit.mjs <html>`: evidence for R4, R5, R11, R14. Record hard and soft lines.
2. `node scripts/accent-text-check.mjs <html>`: measured contrast of every text line against the pixels actually behind it (fills, swipes, ground). Evidence for R14 and R21. Catches what audit's CSS-based contrast misses.
3. `node scripts/figqc.mjs <absolute path>`: evidence for R5, R15. "0 figures" means check by eye.
4. Open the exported file at its intended size: the only evidence for R0, R6–R13, R17, R18, R21.
5. A cold reader: the only evidence for R1.
6. SIMI OS ship gates (anti-ai on the words, brand/legal) still apply to anything published.

## D. Log template
```
SCORECARD  <graphic>  <export path>  <date>  maker: <who>  reviewer: <who>
CONTEXT    audience / where / what they should know or do after
PREFLIGHT  P0 2 | P1 2 | ...
REVIEW     R0 2 | R1 UNVERIFIED | ...
STATUS     critical: pass / fail / blocked-by-UNVERIFIED     score n/max on scored lines     UNVERIFIED k
CHOSEN     primary <device> because <relationship>; rejected <device> because <reason>; ground <sand|charcoal> because <reason>
FIXES      <line>: <evidence> -> <specific change>
PENDING    <each UNVERIFIED line and what evidence would close it>
```
