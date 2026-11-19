# Infographic Studio — Portable Context (v1)

**What this is:** the visual engine compressed into one paste, for a model that cannot clone the
repo — Grok, GPT, Gemini, a local model. Paste this first, then paste the one template and the
one law section the task needs.

**Written:** 2026-11-19. **Canon:** this file is a *projection* of the `infographic-studio`
repo. If this and the repo disagree, the repo wins. If the repo and the Infographic Bible print
disagree, the Bible wins.

**What a non-cloning client loses** is the gates, not the judgement. `audit.mjs`, `figqc.mjs`
and `render.mjs` cannot run here. So a figure built from this paste is a **draft**: it has to go
back through the repo before anyone calls it done. Say that plainly instead of implying a pass.

---

## 0. The one-paragraph brief

Simi Anand makes figures that carry an argument, not decoration. Every figure is HTML rendered
to PNG by a script, gated by a linter, in one of four named visual registers. Nothing is
hand-styled and nothing is image-generated with text in it. The system's whole bet is that a
picture is owed only when prose is failing at something specific — simultaneity, magnitude,
topology, or recognition — and that naming which one is upstream of every other choice.

---

## 1. The spine — six steps, four of them before a mark is made

**POINT · STRIP** → is there a picture here at all
**SHAPE · SIZE** → which picture
**DRAW · GATE** → make it, check it
**BANK** → register anything new back into the Infographic Bible

Steps 1 and 2 are the most-skipped and the cheapest.

1. **POINT.** One sentence, in Simi's words, of what the reader walks away holding. If that
   sentence needs an "and", it is two pictures.
2. **STRIP.** Remove the visual. Does the point survive intact? If yes it was decoration — say
   so and stop. **A session that never returns "this does not need a picture" is not running
   this step.**
3. **SHAPE.** Name the INTENT (the A1–D7 taxonomy) — what is prose failing at? Then look up the
   DEVICE. Then pick a template. In that order; the device library holds far more moves than the
   template folder does.
4. **SIZE.** The surface decides the register, the word budget and the glyph floor.
5. **DRAW.** Copy a template, fill it, keep the canvas structure and footer.
6. **GATE.** All of them, in order, before Simi sees it.

---

## 2. The registers — never blend, never cross

| register | character | scope |
|---|---|---|
| **KEEL** | warm cream, riso texture, Bricolage Grotesque display, Editorial Today body, Casual Human as the hand, a highlight mark | **Simi's personal brand only.** Never APAS |
| **DATUM** | Instrument Serif + Inter, one gold one jade, three grounds (bone light, forest dark, graphite charcoal). Quiet, exact, editorial | **Global.** Simi, APAS, any venture |
| **EMBER** | one deep ground at ~90% of the frame, Playfair Display *italic as the default*, justified body, floating text block, zero ornament | **Simi only.** v1 is **not cleared to ship** |
| **APAS** | Inter + Playfair Display | the family business only |

**The surface names the register, never habit and never mood.** Tie-breaker by the artifact's
job: **liked → KEEL · trusted → DATUM · believed → EMBER.**

Global means a register may be *used* anywhere, never *blended*. One artifact, one register.

**Type bans:** Inter and Space Grotesk are banned in KEEL outright. They stay in DATUM and APAS
because both are *defined* as two-faces-and-no-third with Inter as the body — deliberate, not an
oversight.

**Accents re-measure per ground, never carry across.** Butter is 11.52:1 on charcoal and 1.13:1
on cream. Salmon is 8.60:1 on oxblood and 1.77:1 on bone. A ground flip is a re-measure, not a
colour swap. This is the thing most often got wrong.

**EMBER is bad at data by construction** — no chart language, no second series colour, no legal
way to paint areas. A bar chart in EMBER is a DATUM artifact wearing the wrong clothes.

---

## 3. Surface — the law most often broken

**A surface is defined by the pixel width where the DECISION happens, not by the export size.**
A YouTube thumbnail exports at 1280 and is decided at about 168. The glyph floor follows the
decided width, and it caps how many words can be in the picture. **Ask the size first.**

Five families, 22 surfaces. The shorthand that matters:

- **S1 inline figure** — inside an essay. Whatever shape the argument needs.
- **S3 share card** — travels alone. 1080×1350. **This is the S3 law, not a global one.**
- **S4 video frame** — 16:9.

Declare it on the canvas (`data-surface="S3"`) or a gate cannot judge the piece against its own
law.

---

## 4. Hard rules

**Caught by a gate in the repo:**

- **No eyebrow on a figure. Ever.** The headline names the entity; an eyebrow restates
  orientation nobody needed. Repeat ruling.
- **A figure embedded in a piece carries no caption and no source paragraph.** The prose is
  already on the page. A figure that travels alone keeps its caption (12–16 words, flat
  statement then the turn, never describes the drawing). A banned caption's source moves to the
  essay's figure credit line.
- **The headline must name the entity and the number** the figure proves.
- **Fonts must be in the register's allowlist**, actually loaded, and ≥15px.
- **Contrast and accent salience** measured against the ground, not eyeballed.

**Nothing catches these — they are on you:**

- **Every number, quote and credential is real or marked `[VERIFY]`.** Never invent one, and
  never invent Simi's own results or stories. Example numbers in reference files are fake;
  never lift one and present it as data.
- **Image generation may never render text or numbers.** It invents labels, and a wrong number
  inside a picture never gets proofread. Text-bearing work is HTML.
- **No em dashes, no emoji**, deny-replace ("it's not X, it's Y") at most once.
- **Cover the picture and read the headline alone.** You must know exactly what the picture
  proves. Headline and image have to gel like a hook.
- **Vary the TYPE across a set, not just the subject.** Five conceptual metaphors in a row is
  decoration with different props. Spread across quantity (ISOTYPE), rank, composition, matrix,
  specimen, timeline, table. **If the piece has real numbers and every figure is a drawing of an
  idea, you skipped the data.**
- **Hand-drawn marks are strokes, never a handwriting font.** Emphasis in a mono-weight hand is
  underline, size or ground — never faked bold.

> **A 100/100 from the linter is not compliance.** It means nothing the linter tests for is
> broken. Five figures once scored 100/100 while breaking four standing rulings that were
> already written down.

---

## 5. Borrowing from someone else's work

A device found in another corpus crosses into Simi's register only after **fusion with a second
source**, or an explicitly logged solo adopt — a dated line naming the device, the single source,
and why fusion was declined. Never silent.

An outside device ships as a working **native** template that passes these gates, never their
look recoloured. Their spec is evidence; it is not our spec.

---

## 6. If you are asked to make a figure right now

1. Say the POINT in one sentence. Run the STRIP test out loud. Be willing to stop here.
2. Name what prose is failing at, then the device, then the shape.
3. Ask which surface, and therefore the decided width. Do not assume 1080×1350.
4. Name the register and justify it by the artifact's job, not by taste.
5. Build it as self-contained HTML with the register's tokens inline. One idea per frame.
6. Hand it back labelled **draft, ungated**, and name which gates still have to run in the repo:
   `audit.mjs` (≥95, zero hard fails), `figqc.mjs` if it carries hand-authored SVG.
7. Flag every number you could not verify as `[VERIFY]`. Do not smooth over a gap.
