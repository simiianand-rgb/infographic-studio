# Type A Woman article: visual trace, revisions, readability and studio-path comparison

Read-only trace, 2026-12-19. Nothing was edited, committed or published. The only browser action was closing the Substack subscribe pop-up.

**Article.** "The Death of the Intellectual Type A Woman (AI Killed Her)", published 2026-12-12T17:40Z.
- **Live URL:** https://simiianand.substack.com/p/the-death-of-the-intellectual-type (the publication is **simiianand**, with two i's).
- **The URL in the brief is wrong.** `simianand.substack.com/p/the-death-of-the-intellectual-type` returns **404**. That domain is an older publication whose only post is "Coming soon" (2024).

---
## 0. What the records are, and which ones are missing

| Record | Location | What it holds | Status |
|---|---|---|---|
| Build log | Eden `b157ebe1-45dc-4a07-abf6-61fe87587012`, "SUBSTACK · The Death of the Serious Woman · OUTLINE + OPENING DRAFT v1" | Parts 1 to 12, written by Claude on Dec 10 (about 10:15 PM to 11:35 PM ET) and Dec 12. Has every visual decision and draft revision with a timestamp. Part 10 gives the "full image list in the draft". | VERIFIED, primary record |
| Idea doc | Eden `941061c2-5418-467e-b2a3-eaa9edafd4e1` | Simi's raw voice for the build session (Dec 10, about 10:00 to 11:20 PM ET), transcribed word for word | VERIFIED, primary record of her words |
| Research packet (Claude) | Eden `d000cdd8-186d-4576-a7c8-7e305b20401f` | Studies S1 to S11 with URLs, chart data, the visuals queue V1 to V13 (the original concepts), alt-text drafts | VERIFIED |
| Research packet (Codex) | Eden `4a67a96c-9b9c-4a4a-a267-4e35458d05bb` | Codex research, merged into d000cdd8 | VERIFIED (not read in full) |
| Grok brief | Eden `f7019c01-db19-4f6d-af24-2ed2bc05c34b` | Source of the @thatgirlevia and @OrevaZSN posts | VERIFIED (preview only) |
| Creator research | Eden `919bda4b-d01f-4689-b076-a4d249b04073` | Handles for Kristy Sarah and Alexandra Madison / Jon Bouffard | VERIFIED (preview only) |
| ★ Substack playbook v3 | Eden `3afc22ed-ae3d-4491-ab69-c18f9649fa04` | Part F (F-V1 to F-V15) plus "Simi's nuances · revision log (Serious Woman, Dec 10)" | VERIFIED |
| ★ CORE | Eden `c9763b66-1682-4e93-bdeb-fcc6549178bf` | Voice moves 13 to 15; X6 extended to captions (Dec 10); F20, F21, F22 | VERIFIED |
| Studio rules | `~/Documents/CLAUDE PROJECTS/infographic-studio/brand/design-rules.md` lines 506 to 640: PROOF CARDS (1 to 11), Joke-led infographics (Dec 9), Real scene (Dec 9), "What Simi changed on the Type A Woman drawings" (1 to 20) | The studio copy of the rules | VERIFIED, but **uncommitted** (see below) |
| **Originating conversation** | **NOT FOUND locally** | — | GAP |

**Why the originating conversation is a gap.**
- `grep` over every `~/.claude/projects/**/*.jsonl` for `serious-woman` or `Serious-Woman` finds only Dec 16 to 19 sessions, which are this audit and its siblings: `52c9547d`, `1b639705`, `17eeb701`, `04983d23`. None is from Dec 10 to 12.
- There is no `~/.claude/projects` folder for the infographic-studio path at all.
- Claude desktop `local-agent-mode-sessions` has no hits.
- The records point to a Claude chat that is not stored here. The build log says the PNG "is in Simi's Claude chat from Dec 10", and the research packet says Simi's photos were "sent in Claude chat Dec 10, 9:36 PM ET". That points to claude.ai or desktop chat, which keeps no local transcript.

**Adjacent record that does exist.** Codex desktop session `~/.codex/sessions/2026/12/10/rollout-2026-12-10T21-25-45-01a262eb-b737-7e62-b64d-c28dce493f95.jsonl`. Its contents:
- research and Eden filing at 02:25 to 03:32Z on Dec 11, i.e. Dec 10, 9:25 to 10:32 PM ET;
- three of Simi's 2004 photos attached at 02:59Z;
- reads of the build log.

It is **not** the drawing session.

**Draft files.** The `_drafts/` HTML timestamps (22:03 to 23:27, Dec 10) and the output PNG timestamps (22:03 to 23:03) match the build log's ET times. That is strong circumstantial evidence the drafts came from the same Claude chat. INFERRED.

**`design-rules.md` is not committed.** `git log -S "What Simi changed on the Type A Woman drawings"` returns nothing. The whole Substack, Type A and Joke-led block lives only in the uncommitted working tree: `git diff --stat` shows +122/−4, from another session.

**Two other storage gaps.**
- `_drafts/` and `outputs/` are both gitignored. The 8 `serious-woman-*_pl.html` sources and all PNGs exist on one disk only, with no git history.
- The thread's graphics file `_drafts/serious-woman-thread_pl.html` (build log Part 12) is **not on disk**. `ls _drafts` shows only 8 serious-woman files: aronson, carousel, extras, photos, proof2, proof, thumb, tips.

---
## 1. Images in the live article

**Count.** There are 17 images, not the 12 the reviewer listed. The reviewer's list missed:
- the two childhood photo cards;
- the Krissy Cela proof card;
- the Kristy Sarah / Alexandra Madison reels card.

The reviewer's single "annotated social evidence" is really two cards: Krissy Cela and Reddit.

**Displayed width.**
- **Desktop:** 728 CSS px at both 1280 and 1742 viewports. Body text is 19px.
- **Mobile (375 viewport):** 343 CSS px, DPR 2. Body text is 17px.

**Files.**
- Every uploaded file is 2400 px wide, i.e. a 1200 px source canvas at 2x.
- Every published pixel size matches the output PNG of the same name exactly. Byte identity is not verified, because Substack re-encodes.
- No image has a `<figcaption>`. Every image has substantial alt text (144 to 443 characters; see §6).

| # | Published (WxH) | One-line description | Output PNG (`outputs/serious-woman-substack/`) | Draft + key |
|---|---|---|---|---|
| 1 | 2400x1520 | Deleted-joke email pair (Bali monks joke; "oh fuck." / "i'm gonna get fired." bubbles); "rip to every joke that died in drafts." | `Serious-Woman_meme-joke-died-in-drafts_v02.png` | `serious-woman-extras_pl.html?k=email` |
| 2 | 2400x1218 | Two juice photos, "i really thought i was serving here." | `Serious-Woman_photo-juice_v04.png` | `serious-woman-photos_pl.html?k=juice` |
| 3 | 2400x2142 | Pink gown with zoom circle, "she was a bad bitch before she could spell it." | `Serious-Woman_photo-gown_v02.png` | `serious-woman-photos_pl.html?k=gown` |
| 4 | 2400x1520 | Same joke, told by a man and by a woman (Evans 2019) | `Serious-Woman_draw-same-joke-twice_v03.png` | `extras?k=joke` |
| 5 | 2400x1900 | Opposing posts (@thatgirlevia Threads vs @OrevaZSN X) + "me, reading both: wait, they're both low-key right??" | `Serious-Woman_proof-two-posts_v05.png` | `serious-woman-proof_pl.html` |
| 6 | 2400x1520 | Volume-knob timeline, juice photo inside the MAX knob | `Serious-Woman_draw-volume-knob_v03.png` | `extras?k=knob` |
| 7 | 2400x1520 | "Too much" closet: 4 dresses tagged annoying / intense / a lot / cringe, on a timeline | `Serious-Woman_draw-too-much-closet_v03.png` | `extras?k=closet` |
| 8 | 2400x1520 | Two versions: the founder vs the Wall Street girl | `Serious-Woman_draw-two-versions_v01.png` | `extras?k=two` |
| 9 | 2400x1520 | 93/100 chair grid | `Serious-Woman_draw-93-chairs_v02.png` | `extras?k=chairs` |
| 10 | 2400x1520 | Brick wall: stand-in vs the real her (Natasha Bedingfield) | `Serious-Woman_draw-the-wall_v03.png` | `extras?k=wall` |
| 11 | 2400x1520 | Type A starter pack, six tiles, "(mine, my twenties)" | `Serious-Woman_draw-type-a-starter-pack_v01.png` | `extras?k=starter` |
| 12 | 2400x1520 | The type A email, then and now (11pm, 32 minutes, "Thanks!" vs prompt, 4 seconds, em dash) | `Serious-Woman_draw-email-then-and-now_v01.png` | `extras?k=prompt` |
| 13 | 2400x1640 | Krissy Cela IG proof card (wine glass, 51.2K likes, others blurred) | `Serious-Woman_proof-krissy-cela_v01.png` | `serious-woman-proof2_pl.html?k=krissy` |
| 14 | 2400x1380 | Reddit sticky notes (quoted, no usernames) | `Serious-Woman_proof-reddit_v01.png` | `proof2?k=reddit` |
| 15 | 2400x1720 | Kristy Sarah + Alexandra Madison reels side by side | `Serious-Woman_proof-goofballs_v01.png` | `proof2?k=goof` |
| 16 | 2400x1800 | Aronson 1966 coffee-spill pair (92% vs ~30%) | `Serious-Woman_draw-coffee-spill_v01.png` | `serious-woman-aronson_pl.html` |
| 17 | 2400x1920 | Four-panel "how to be warm and sharp" guide | `Serious-Woman_draw-four-tips_v01.png` | `serious-woman-tips_pl.html` |

**Built but not in the article.**
- `extras?k=rope`, the tightrope drawing. It was not shipped. Simi asked for Joan Williams as a hyperlink instead ("just put a link, hyperlink it"; playbook nuance "A study can be a hyperlink instead of a drawing").
- The thumbnail (`thumb`, v02, the Substack cover).
- The 13-slide carousel (`outputs/serious-woman-substack/carousel/`).

**Superseded versions on disk:** knob v01 and v02, closet v02, same-joke v01 and v02, wall v01, meme v01, juice v02 and v03, two-posts v02, thumbnail v01.

---
## 2. Each visual: its relationship, its record, and Simi's revisions

Notes on this table:
- Quotes are Simi's words from idea doc 941061c2, unless the playbook (3afc22ed) or `design-rules.md` (DR) is named.
- "Illustr./source" says whether the visual's scenes and numbers are illustrative, and whether a source or caveat is shown.

| # | Relationship it serves | Origin record | Simi's revision(s) that shaped it | Illustrative vs sourced |
|---|---|---|---|---|
| 1 Email pair | Before/after inside one moment (the self-edit), inner monologue | Idea doc: "make a meme about if you're a woman who has ever deleted a joke from an email"; build log Part 5 ("Inserted: email meme (Bali monks joke)") | "putting their internal thoughts"; the joke punched up to "moving to Bali and living with the monks" (playbook: "go more absurd and more specific"); placement after the opening line | Illustrative scene; "4 seconds" is a joke number (DR rule 10); no source needed |
| 2 Juice photos | Identity anchor: who she was, the "then" of the timeline | d000cdd8 Photo A; CORE F21; playbook F-V14 | Never dump photos raw (F-V14); "zero filter. zero napkin." rejected as "AI slop" (CORE X6); kept "i really thought i was **serving** here."; a line before and after every image (F-V15) | Her real photo; caption is a self-roast |
| 3 Gown photo | Same, with a zoom-in on the smirk | d000cdd8 Photo B | Kept "she was a bad bitch before she could spell it." | Real photo |
| 4 Same joke | Controlled comparison: same act, two verdicts (the study) | d000cdd8 S3 (Evans 2019) + V3; build log Part 6 (V3 "re-concepted as the same joke told twice") | "I don't want performance reviews in it"; "people need to know what the intention of that infographic is"; "put some, like, hair on it so it's a him… say what he's saying"; "Same joke, different verdict sounds like an AI… phrase" (DR rules 1 to 5) | **The joke line and the "room thinks" verdicts are illustrative, not from the study** (§5). A citation line is present; no link in the image or the prose |
| 5 Opposing posts | Tension: two true things that contradict (playbook S3) | Build log Part 1 S3; Grok brief f7019c01 | "an arrow that says they're both low key right… in the handwriting… internal mental thoughts" (DR rule 13) | Real screenshots; likes as of capture |
| 6 Volume knob | Timeline: an incremental loss across stages | d000cdd8 V2; build log Parts 3 and 5 | "Put some arrows in beneath each one… so it's like… a timeline" (DR rule 7); "put my picture in that pink circle"; ages dropped until confirmed; "nobody" caption killed (X4) | Illustrative; no data |
| 7 Closet | Catalogue of variations of one insult over time (CORE F22) | Build log Part 3 V2b; Part 5 | "abrasive" and "performance review" cut ("no performance reviews", DR rule 8); "same insult. new season." killed as a two-beat caption (DR rule 5) | Illustrative |
| 8 Two versions | Persona pair: two forms of one type | Build log Part 1 H2 2; Part 10 image list | "the founder, the Wall Street go girl, like you can visualize those examples" | Illustrative personas |
| 9 93 chairs | Ratio / unit array (isotype) | d000cdd8 S10 + V5; build log fact table "93 per 100, 2025 … (opened) ✓" | V5's draft note "7 chairs per 100 promotions. every year. it adds up." was replaced by the "quick chat" callback; F-V10 (never a plain two-number chart) | Real figure; source line "McKinsey & LeanIn.Org, Women in the Workplace 2025"; **framing risk** (§5) |
| 10 The wall | Metaphor: the split self, masked vs real | Build log Part 1 H2 3 (her "this wall" note); Part 6 | "belting Natasha Bedingfield unwritten in the car like a psychomaniac… 'Per my last email,' in a deep corporate voice… [the caption] sounds like AI slop" (DR rules 11 and 12) | Illustrative |
| 11 Starter pack | Confession inventory (her twenties) | d000cdd8 V6; build log "Simi approved it as hers by voice, Dec 10, ~9:50 PM" | Inner voice at full volume: "this girl has so much fucking value…" (playbook), drawn as "this girl has value" (the goal) | Her confession; "47 tabs" is a joke number |
| 12 Email then/now | Then/now contrast: years of craft vs a 4-second prompt | Build log Part 1 V8/V9 replaced; Part 10 list | Chronically online detail: "I love… little things like that that show you're chronically online" (about the em dash; DR rule 14); visual vulgarity (DR rule 6: googling "is 'per my last email' rude" at 11pm, "32 minutes later") | Joke numbers (32 min, 4 s); the Noy & Zhang stats were not drawn |
| 13 Krissy Cela | Evidence annotation: a real person's post | Build log Part 6 (Eden card 775f3a5b) and Part 8 | "Krissy Cela… holding a cigar and cursing" (the card shows a wine glass, a mismatch flagged in Part 12); blur others (DR rule 15) | Real screenshot; 51.2K likes as of Dec 10 |
| 14 Reddit notes | Evidence of critics, quoted not faked | Build log Parts 6 to 8 | "Reddits of people talking shit about her"; Reddit blocked in Chrome, so drawn sticky notes "quoted, usernames left off" (DR rule 15) | Quoted. **The subreddit, date and score that DR rule 15 requires are not visible in the alt text.** [VERIFY in PNG] |
| 15 Goofballs | Show the named creators (proof of the skill) | Build log Parts 7 and 8; 919bda4b | "you should show Christie's visuals too, and John and Alexandra" (DR rule 17); pregnancy loss kept out | Real screenshots |
| 16 Coffee spill | Study explainer as a 2-up comparison | d000cdd8 S1 + V11; build log Part 9 | "the experiment with Elliot Aronson… do a visualization… break it with visuals" (DR rule 16) | 92% / ~30% from the study. **The 48-men caveat and the "boost was a trend" caveat are not in the drawing** (the draft comment notes "48 male students"); the prose links the DOI |
| 17 Four tips | List preview placed BEFORE item 1 | Build log Part 9 | "there should be a graphic with these four things, like a funny meme… before number one" (DR rule 16); "group chat" caught and replaced (DR rule 19) | Illustrative scenes |

**Cross-cutting grammar and where it came from.**
- **Charcoal ground #222222**
  - VERIFIED in DR "EMBEDDED GRAPHICS BLEND" (Dec 8) and playbook F-V2.
  - Enforced by audit `embed-blend`.
- **White sketch lines `#f2f1ec` drawn with rough.js** (`assets/js/rough.js`)
  - VERIFIED in the draft source.
  - The rough.js style comes from DR "PROOF CARDS" rule 4.
- **Casual Human handwriting**
  - Files: `assets/fonts/CasualHuman.otf` and `CasualHuman-Bold.otf`, loaded by `@font-face` in every serious-woman draft.
  - VERIFIED in DR "THE HAND" (2026-08-25) and F-V2.
  - It renders in capitals on the live page.
- **Butter `#F6E3A2`** for headline and handwriting, and **pink `#F6BCD2`** for highlights (`<b>` with pink background and ink `#211f1b`).
  - VERIFIED in DR "EMBEDDED…" rule 6, "butter + original pink (Simi, 2026-12-08)".
- **Light blue `#C3DBFF`** (`BLUE` in the drafts).
  - It equals `handdrawn.css --ink-blue` and `tokens.css --blue`.
  - **It is not KEEL periwinkle** (`tactile.css --peri #aab4f6`). Calling it "periwinkle" is INFERRED and inexact.
  - No Substack rule names it. Its use is NOT FOUND as a ruling.
- **Muted greys.** `#bdbab2` is used for `.lab.c` stage and source labels. `#8a877f` is `GREY`. Both come from the loneliness `_pl` scaffold (INFERRED; the draft comment says "built … on the loneliness-extras_pl.html scaffold").
- **`brand/tactile.css` is linked but only lightly used.** Text uses inline Casual Human. Bricolage and Newsreader are not used in these figures.
- **Photo and screenshot assets** live in `_drafts/proofsrc/` (gitignored):
  - `sw-juice-chair.jpg`, `sw-juice-closeup.jpg`, `sw-juice-face.jpg`, `sw-juice-thumb.jpg`, `sw-pink-gown.jpg`. These are Simi's 2004 photos. The Codex session shows `~/Downloads/2004-08-22 11.45.56.jpg`, `2004-08-22 11.46.42.jpg` and `2004-11-11 18.20.09.jpg` attached at 02:59Z, Dec 11.
  - `sw-threads-evia.png`, `sw-x-oreva.png`, `sw-krissy-post.jpg`, `sw-kristy-reel.jpg`, `sw-alexjon-reel.jpg`. These are screenshots taken Dec 10, per the draft comments.

---
## 3. Readability at the real display widths

**Method.**
- Effective CSS px = source px × displayed width / 1200 canvas.
- Desktop width is 728 (×0.607); mobile width is 343 (×0.286).
- Font sizes come from the draft source.
- Contrast is the WCAG ratio computed from the source hex.
- The studio's own wanted glyph is about 12 effective px on both essay-inline (680 deciding read) and essay-inline-mobile (390 read), per `bible-data/Infographic-Bible_Surfaces_v1.json`.
- Article body text is 19px on desktop and 17px on mobile.

| Item (draft) | Source px / weight / colour on ground | Contrast | Desktop px | Mobile px | Verdict |
|---|---|---|---|---|---|
| Email body, incl. the Bali joke (`email`) | 22 regular, `#211f1b` on `#f2f1ec` | 14.6 | 13.3 | **6.3** | Below body size on desktop; illegible on mobile |
| Email header "to/re" | 20 | 14.6 | 12.1 | **5.7** | Fails on mobile |
| Struck-out joke (draft 2) | 22, `#8a877f` on `#f2f1ec` | **3.17** | 13.3 | **6.3** | Low contrast, though intentionally de-emphasised |
| Thought bubbles | 21 bold, `#f2f1ec` on `#2f2e2b` | 12.0 | 12.7 | **6.0** | These carry the punchline but sit at the size floor |
| Founder / Wall Street lists (`two`) | 21 **regular**, `#f2f1ec` on `#2a2926` (not grey in source) | 12.9 | 12.7 | **6.0** | Thin regular strokes at 0.6x read as grey: the PNG has only ~1k full-intensity text pixels in the list block, mostly anti-aliased. Fails on mobile |
| "ha" / "salad" labels | 16, `#8a877f` on `#222` | 4.4 | **9.7** | **4.6** | Fails at both widths |
| Knob stage labels ("the juice era"…) | 24 bold, `#bdbab2` on `#222` | 8.2 | 14.6 | **6.9** | Small; fails on mobile |
| Knob level labels ("MAX", "too much?") | 28 bold, `#f2f1ec` | 14.1 | 17.0 | 8.0 | OK on desktop, weak on mobile |
| Starter-pack tile labels | 22 **regular**, `#211f1b` on `#f2f1ec` | 14.6 | 13.3 | **6.3** | Contrast is fine in source. Hachure fill and thin regular weight make them read pale, so the reviewer's "pale" is a weight and size effect, not a hex effect |
| Chair side note | 26 bold, butter on `#222` | 12.5 | 15.8 | **7.4** | OK on desktop, fails on mobile |
| Chair source line | 18, `#bdbab2` | 8.2 | **10.9** | **5.1** | Fails at both widths |
| Same-joke "he says / she says" | 22, `#6b665d` on `#f2f1ec` | 5.0 | 13.3 | **6.3** | Mobile fail |
| Same-joke outcome labels (verdicts) | 22 bold; him: `#211f1b` on butter; her: `#f2f1ec` on `#2f2e2b` | 12.9 / 12.0 | 13.3 | **6.3** | The verdict is the point but is set smaller than the joke (28) and the caption (32). Fails on mobile |
| Same-joke citation | 18, `#bdbab2` | 8.2 | **10.9** | **5.1** | Fails at both widths |
| Headlines / captions (most) | 30 to 44 bold butter | 12.5 | 18 to 27 | 8.6 to 12.6 | Desktop fine; mobile mostly under 12 |

**Screenshots taken.**
- Mobile 375: the two-versions card and the email meme. Both list and bubble text are unreadable.
- Desktop 1280: the chair grid (728 wide). The source line is barely legible.
- The viewport was reset to desktop afterwards.

**Conclusion.**
- **Contrast is not the main problem.** Almost every pair is ≥ 8:1. The exceptions are deliberate de-emphasis, `#8a877f` at 3.2 and 4.4.
- **The problem is effective size.**
  - Every annotation layer sits at about 12 to 13 px on desktop, below the 19 px prose.
  - On mobile almost everything except headlines falls to 5 to 8 px.
  - Thin regular-weight Casual Human makes it worse.
- **Why the gate missed it.** `audit.mjs` checks `MIN_FONT_BY_SURFACE = { S1: 12 }` in **canvas** px. On a 1200 px canvas shown at 343 px, a 12 canvas-px glyph is 3.4 effective px. The floor is mis-scaled for these canvases. I ran `node scripts/audit.mjs _drafts/serious-woman-extras_pl.html` (default `k=knob`, read-only). It **passes**, including "font-floor: all text ≥ 12px for S1 (min 24px)", even though the stage labels are 6.9 px on mobile. `figqc.mjs` uses min_glyph_pct from the surfaces JSON. Applied to the 1200 canvas, that is 1.76% = 21 canvas px on desktop and 3.08% = 37 canvas px on mobile, which would catch this. There is no record that figqc or audit was run on these drafts: the build log has no audit score.

---
## 4. Alt text and captions

- All 17 `<img>` elements carry descriptive alt text (144 to 443 characters).
  - The alt text reproduces the handwritten copy, the source lines (Evans 2019; McKinsey & LeanIn 2025), and the relationship (e.g. "93 filled, 7 empty and circled").
  - It reads as authored, not auto-generated. Its origin is NOT FOUND in the records; d000cdd8 §5 has an early alt-text draft list for charts that were never built.
- **No visible captions** (`figcaption` is absent on all 17).
- **Alt-text gaps.**
  - #16: the alt says "liked more / liked less" but omits the 48-men, 1966 caveat.
  - #9: the alt repeats the "one of them is still waiting" personification.
  - #14: the alt omits subreddit, date and score.

---
## 5. Claim checks

**Same-joke study (#4).**
- **Source.** Evans, J. B., Slaughter, J. E., Ellis, A. P. J., & Rivin, J. M. (2019). Gender and the evaluation of humor at work. *Journal of Applied Psychology, 104*(8), 1077–1087.
  - Accessible link in the record: https://management.eller.arizona.edu/sites/default/files/leader_humor_jap_in_press.pdf (author preprint).
  - Coverage: https://azbigmedia.com/business/workforce/study-people-respond-differently-to-male-and-female-humor-at-work/
  - Both are cited in d000cdd8 S3. Not re-opened today. [VERIFY live]
- **What the study did.** Participants watched a male or female actor give the **same retail-manager presentation with or without humor**. Men's humor read as functional and women's as disruptive. Funny women got lower leadership-capability and performance ratings.
- **What is illustrative.** The quoted joke "this meeting could've been an email" and the "room thinks: hilarious. leadership material." / "hmm. is she serious enough?" cards are **illustrative wording written for the drawing, not from the study.**
  - Simi picked the joke because it reads instantly (DR rule 4).
  - The title says "a study showed people the same joke". That is literally true in spirit (same humorous presentation), but it implies this joke.
  - Recommendation: mark it illustrative, e.g. "(our joke, their finding)", and set the verdict labels larger.
- **Missing link.** The article paragraph ("In 2019, researchers at the University of Arizona…") has **no link**. The image citation has no URL. Recommend linking the preprint.

**93/100 chair grid (#9).**
- **Source.** McKinsey & Company and LeanIn.Org, *Women in the Workplace 2025*, https://www.mckinsey.com/featured-insights/diversity-and-inclusion/women-in-the-workplace (d000cdd8 S10, "opened"). It reports: for every 100 men promoted to manager, 93 women (74 women of color); 81 in 2024.
- **What the numbers mean.** 93 and 100 are a **rate ratio**: women promoted per 100 men promoted. 100 is not a pool of women, and 7 is not a count of women.
- **How the graphic misleads.**
  - It draws 100 chairs with a pink head on 93. That reads as 100 seats with 7 women missing.
  - The side note says "7 empty chairs. one of them is still waiting on her 'quick chat.'"
  - The article prose says "seven women per hundred left standing". That **is** readable as a measured count of individual women passed over, and the denominator is men's promotions, not women.
  - The record's own caveat (S10: the figure improved from 81, so do not call it worsening) is not shown.
- **Recommended fix.** Label the grid as a ratio: "100 men promoted → 93 women promoted". Draw the 100 as the men's line and the 93 as the women's line. Replace "left standing" with "7 fewer promotions per 100 men's". Link the report. [VERIFY: re-open the 2025 report to confirm the exact wording "first-level manager".]

**Other claim notes.**
- Coffee spill: the prose links the DOI, but the drawing omits caveats (n=48 men; the boost was not significant on its own, per d000cdd8 S1).
- Krissy Cela card shows a wine glass, while the essay and thread mention a cigar (Simi's own observation, kept as "I think"). Flagged in the build log for the thread.
- Joke numbers (32 min, 4 s, 47 tabs) are allowed by DR rule 10 when obviously jokes. Real figures need a source line. That is consistent here.

---
## 6. Studio active path: what selects, generates or checks these decisions

**Statuses.**
- ENFORCED: a script checks it.
- SELECTABLE: reachable via `node scripts/templates.mjs`.
- DOCUMENTED ONLY: rule text, no mechanism.
- ABSENT: not anywhere in the active path.

**Facts behind the statuses.**
- `templates.mjs` lists 70 templates. **None** is a `_pl`, proof-card, nostalgia, loneliness-extras or serious-woman file; `_drafts/` is gitignored and not scanned.
- `SKILL.md` and `AGENTS.md` mention none of: `serious-woman`, `_pl`, Casual Human, `#222222`, joke, vulgar, chronically online, starter pack, alt text.
- `AGENTS.md` line 7 points to DR "PROOF CARDS AND NOSTALGIA DRAWINGS FOR SUBSTACK". That is the only routing into these rules.

| Decision / device | Status | Evidence |
|---|---|---|
| Charcoal `#222222` ground blends with page | **ENFORCED** | audit `embed-blend` ("ground matches the host page (#222222)") |
| Casual Human allowed | **ENFORCED** (allowlist only, not required) | `audit.mjs` BRAND_FONTS handdrawn/tactile lists |
| Contrast AA | **ENFORCED** | audit `contrast` passed |
| Glyph size at the deciding read | **ENFORCED, but mis-scaled.** audit floor is 12 canvas px; figqc pct floors would catch it but no record they were run | audit and figqc source; my audit run passed |
| No publication chrome; footer = source only; no eyebrow | **ENFORCED** | audit BRAND checks |
| Banned words / em dash in captions (DR rule 19, X1, X4, X6) | **DOCUMENTED ONLY** | no nobody/quietly/em-dash/two-beat check in audit.mjs |
| Captions are jokes in her voice; no two-beat parallel captions (DR rules 5, 6, 12; R11b) | **DOCUMENTED ONLY** | Visual-QA-Scorecard R11b (rubric, manual) |
| Intention in the title (DR rule 1) | **DOCUMENTED ONLY** (audit prints it as "NOT CHECKED HERE: headline CLARITY") | audit footer |
| Who's talking, "the room thinks" labels (DR rule 3) | **DOCUMENTED ONLY** | — |
| Characters told apart by hair, tie, dress (DR rule 2) | **DOCUMENTED ONLY**, and **in conflict** with `assets/js/figure-marks.js` ("no faces, no clothing, no skin tone, no gender cues") | Device-Combination-Rules lines 60 and 67 to 69 already log it as "OPEN CONFLICT, not resolved" |
| Timelines left to right with arrows (DR rule 7) | **SELECTABLE by name only.** `handdrawn-timeline` exists but "NO INTENT DECLARED", so it cannot be routed by intent; arrows not verified | `templates.mjs` output |
| Unit array (93 chairs) | **SELECTABLE** (`isotype-unit-array`, B1/B2, KEEL dark); `handdrawn-unit-grid` is name-only | `templates.mjs` |
| Then/now joke split (Dec 9 block; #1, #12) | **DOCUMENTED ONLY** (`_drafts/loneliness-extras_pl.html`, gitignored) | DR lines 524 to 531 |
| Persona pair (#8), starter-pack grid (#11), metaphor drawings (#6, #7, #10) | **ABSENT** as templates; their rules are documented | — |
| Proof card / evidence annotation (#5, #13, #15) and sticky-note quotes (#14) | **DOCUMENTED ONLY** (`_drafts/proof-card_pl.html`, gitignored) | DR PROOF CARDS 1 to 3, 11, rule 15 |
| Personal photos rendered with a self-roast (F-V14, DR rule 9) | **DOCUMENTED ONLY** (`_drafts/serious-woman-photos_pl.html`) | — |
| Visual vulgarity / chronically online detail (DR rules 6, 14) | **DOCUMENTED ONLY** | — |
| A list's visual goes before item 1; study explainers get a drawing (DR rule 16) | **DOCUMENTED ONLY** | — |
| Joke numbers allowed; real figures need a source (DR rule 10) | **Partly ENFORCED**: audit checks the footer FORMAT ("Source:"), not whether a number is real ("every number real and sourced. No check can know that") | audit |
| Alt text / reading order (Scorecard R20) | **DOCUMENTED ONLY** | Scorecard row R20 |
| Final export checked at the real display widths (Scorecard intent) | **ABSENT as a mechanism**; essay-inline-mobile deciding read is still "ESTIMATE [VERIFY]" (390), and the measured value is 343 | Surfaces JSON line 301 |

---
## 7. Conflicts

1. **Gender cues.**
   - DR Type A rule 2 says "Him: short hair and a tie. Her: long hair and a dress." Simi: "put some, like, hair on it so it's a him."
   - `figure-marks.js` and Device-Combination-Rules say no faces, clothing or gender cues.
   - Already logged as OPEN CONFLICT. **Do not resolve silently.**
   - A reconcilable reading is that gendered cues are allowed only where WHO speaks is the content (the same-joke study), and the neutral grammar holds elsewhere. That needs Simi's call.
2. **Joke numbers vs real figures.**
   - DR rule 10 permits obvious joke numbers.
   - #9 mixes a real ratio with a personified joke note ("still waiting on her quick chat") in the same register. That blurs which is data.
   - Recommend a visual split: hand note vs source-bound data.
3. **Playbook self-contradiction.**
   - Playbook F-V14's "Kept" line still says "the juice pair ('zero filter. zero napkin.')".
   - The nuances log, CORE X6 and DR rule 9 say that caption was **rejected** as AI slop.
   - The published card uses "i really thought i was serving here."
   - F-V14 is stale.
4. **Palette naming.** The brief's "periwinkle" accent is actually `#C3DBFF` (hand-drawn ink-blue), not KEEL `--peri #aab4f6`. No ruling names `#C3DBFF` for Substack. (Existing constraint, not resolved here: no cream-and-wine; oxblood is still an open question.)
5. **Rule storage.** The Type A rules exist in Eden (committed in effect) and in an **uncommitted** `design-rules.md`. The `_drafts` sources and PNGs are gitignored. So the studio's "source" for these devices could be lost or overwritten by another session's dirty work.

---
## 8. Recommendations

These are proposals only; none has been applied.

**Revise the published figures** (in new versions; never alter the post):
- Raise all annotation text to ≥ 21 canvas px desktop (≥ 12 effective). For mobile, either:
  - reflow to a narrower, stacked variant (for example a 600 to 700 canvas, two cards stacked instead of side by side), or
  - cut the incidental copy.
- Keep the punchline and point at ≥ 30 canvas px bold.
- **Specific items:**
  - #8: cut each list to 2 items, stack the cards, use bold weight.
  - #1: enlarge the bubbles and the joke line; drop the "to/re" header.
  - #6: stage labels to `#f2f1ec` bold, ≥ 30.
  - #11: bold tile text ≥ 28, or 4 tiles not 6.
  - #9: ratio framing, larger note and source.
  - #4: verdict labels ≥ the joke size, a "(our example)" tag, and a link.
- Add the 1966 / 48-men caveat to #16.
- Add subreddit, date and score to #14.

**Wire the lessons into the studio**, each on her yes:
1. Fix the audit S1 floor to be a percentage of canvas width, using the surfaces JSON (1.76% desktop, 3.08% mobile, with mobile measured at 343).
2. Add a caption-ban check (em dash, "nobody", "quietly", "zero X. zero Y." parallel) for hand-drawn text.
3. Promote `proof-card_pl`, `photos_pl` and a then/now joke split to `templates/` with INTENT headers, so `templates.mjs` can route them. Keep them as devices, not a recipe.
4. Declare intents on `handdrawn-timeline` and `handdrawn-unit-grid`.
5. Add an alt-text plus export-at-display-width row to the run path, not just the Scorecard.
6. Commit or otherwise back up the DR Type A block **by the owning session**, not this one.

**Carry forward the transferable rules, not the recipe:**
- intention in the title;
- one human or vulgar detail and one chronically-online detail where humor fits the purpose;
- a timeline for a "death of" argument;
- show the people you name;
- never fake a screenshot;
- a visual before a list;
- a line in and a line out of every image;
- the charcoal ground for the Pretty Lethal article surface only.

**Leave open for Simi:**
- the gender-cue conflict;
- whether `#C3DBFF` stays as the Substack accent;
- re-opening the Evans and McKinsey sources live.

---

## 11 · Writing provenance (how the ARTICLE TEXT was written) · added Dec 19

Read-only trace. Sources: Eden `eden_list_chats`, `eden_list_skills` and `eden_list_routines` (workspace 34a120e3), the timestamps on the notes, build log b157ebe1, idea doc 941061c2, ★ AGENT BOOT 724b0d71, ★ OPEN WORK LEDGER 06694547 (as captured in a Dec 16 read), and a grep of local transcripts.

### 11.1 Who wrote it, and where (the records)

| Record | Created / updated (UTC) | What it shows |
|---|---|---|
| Idea doc 941061c2 | created 12-10 22:43 · updated 12-11 04:19 | Title "The Death of the Serious Woman" approved by Simi by voice at 5:43 PM ET. Retitled at 11:20 PM ET to "The Death of the Type A Woman (AI Killed Her)". Holds ~35 verbatim voice notes from Simi in the "build session". |
| Claude research packet d000cdd8 | 12-11 02:30 | "Built by Claude… at Simi's ask" (Dec 10, ~9:30 PM ET). Carries Simi's thesis calls ("that's not what I'm saying"). |
| Codex research packet 4a67a96c | 12-11 02:32 | Codex research desk. Matches local `~/.codex/sessions/2026/12/10/rollout-2026-12-10T21-25-45-…jsonl`. |
| Grok research brief f7019c01 | 12-11 02:38 | "Built by: Simi Substack (Grok)… Research only." |
| Codex creators + Reddit research 919bda4b | 12-11 03:33 | Kristy Sarah, Alexandra Madison and Jon Bouffard, Reddit sources. |
| **Build log b157ebe1** | created 12-11 02:49 · updated 12-12 ~18:00 | "Written by Claude, Dec 10, about 10:15 PM ET, after Simi's voice brain dump." Parts 1–12 cover the outline, section drafts v1–v4, a full audit, the Substack draft and the Dec 12 Threads thread. |
| Substack draft 228809777 | Dec 10, 10:15 PM ET onward | Build log Part 5: "From now on, edits go into that draft." Simi asked to "paste it in Substack's draft so I could read". The draft was written through the API by the same Claude agent. |

**The writing agent was "Claude", working in Simi's Claude chat.** That chat had Eden access and could write to the Substack draft. The idea doc says "The PNG is in Simi's Claude chat from Dec 10", and AGENT BOOT logs Claude's sessions to "the Session-Log in the Claude project".

- **Which Claude surface is NOT FOUND.** Grepping every `~/.claude/projects/**/*.jsonl` for the draft id `228809777` turns up only this audit session and one Dec 16 read-only research subagent (04983d23…/agent-a3ba8d233724997ab). That points to a claude.ai or desktop chat, whose transcript is not stored locally. This part is INFERRED.
- **Not done:** I could not grep Claude Desktop's app storage. The search timed out, and the app's IndexedDB is not a readable transcript.

**Eden chats.** Eden lists 24 chats. None is about this piece. The only Eden chat in Dec 8–12 is "whats the background song called" (Dec 10, 20:44 UTC). Every chat has `activeSkillIds: null`. **So the article was not written inside an Eden chat.** Eden served as the shared document store and rulebook that the external agents read and wrote.

### 11.2 What process actually ran (from the build log)

The writing ran on **Eden-native rulebooks**, not on local Claude skills:

- **★ AGENT BOOT (724b0d71).** It routes a Substack essay through ★ CORE (c9763b66), then ★ Substack playbook v3 (3afc22ed), then the piece's hub. It fixes the output order: checklist, then text, then F16 audit, then open items, then "what was logged". Every section in the build log follows exactly that shape, from Part 2 "Checklist (★ CORE §1)" onward. **USED.**
- **★ CORE §1, 15-item flow checklist plus voice and fact checks.** USED, for example in Part 2: "✓ No em dashes, no deny-replace, no rule of three, no 'nobody' or 'quietly'".
- **Self-audit (CORE §1 check 16).** USED in Part 5, which lists the catches and fixes made before pasting. One example: "That doesn't mean… It means…" was flagged as deny-replace (X2) and fixed.
- **★ QA STANDARD scorecard.** Claude ran it on part of the piece (Part 5): D1 hook 91, D2 88, D3 92, D4 86, "~89 strong… NOT READY". **USED (partial, by Claude).**
- **Content Output Gate.** USED, in Part 5: "behavior DM-share · mechanics STOP… CARE… CONNECT… TRUST… ACT". That this is the global CLAUDE.md gate is INFERRED from its exact wording; it may have come from a cross-surface paste.
- **Grok QA ("Run the ★ QA STANDARD").** NOT EVIDENCED as run. A Dec 16 read of the ledger still shows "[ ] Fri Dec 11 · QA/QC" unchecked. No "Type A… QA / PROOFREAD" doc turns up in an Eden search. **UNKNOWN / no record.**
- **Long-Form Threads playbook 808cfc13** (Dec 12 thread, not the article). USED: "checked against the Long-Form Threads playbook 808cfc13".

### 11.3 Skills and tools: what the records show

| Skill / tool | Status | Evidence |
|---|---|---|
| Eden builtin skills (newsletter-writer, humanizer, text-posts…) | **No evidence of use** | `eden_list_skills` returns 21 builtin skills and no user skills. No Eden chat has activeSkillIds. No piece-related chat exists. |
| Eden routines | **None exist** | `eden_list_routines` → 0 routines. |
| `simi-essay-engine` | **UNKNOWN (not named in any record)** | Not mentioned in b157ebe1, 941061c2, d000cdd8 or AGENT BOOT. The build log uses CORE/playbook stage names (B1, F16, E2/E3, W5), not Essay-Engine stage names. |
| `report-card` / `revise-section` | **UNKNOWN (not named)** | Section revisions v2–v4 cite "Simi's note" plus a CORE rule, and no skill. |
| `anti-ai-language-gate` | **UNKNOWN as a skill.** The equivalent ban checks ran via CORE X1–X9 | Part 2 "Voice ✓ No em dashes, no deny-replace…". The skill name is absent. |
| `simi-humor-engine` / `simi-witty-voice-bank` | **UNKNOWN (not named)** | The humour came from Simi's verbatim voice lines (Bali monks, "third vodka cran", Natasha Bedingfield) plus the playbook's "Joke-led infographics" rules. |
| `simi-hook-engine` / `title-factory` | **UNKNOWN (not named)** | The title was set by Simi's voice calls ("AI killed her is a good one"). Part 12 names a borrowed opening "Shape used: P1 doom claim…", which is a playbook move, not a skill. |
| Grep of local transcripts | **Not usable as evidence** | Every Claude Code session's system prompt lists all skill names, so a grep for skill names matches every session from Dec 9 onward. Only an actual Skill tool call would count, and no local transcript of the writing session exists. |

**Answer to "which skills wrote this article":** no record shows any named Claude skill or Eden skill being invoked. What the records show is Claude applying the Eden rulebooks (AGENT BOOT, CORE, Substack playbook, QA STANDARD) plus Simi's live voice notes, with Codex and Grok writing research packets.

### 11.4 Handoff between the writing and the visuals

- **Same agent, same session.** AGENT BOOT §1b: "Visuals come from the Infographic Studio". §2 routes visuals to studio `AGENTS.md`, then `design-rules.md` "Joke-led infographics for Substack". Claude wrote the prose and built the `_drafts/serious-woman-*_pl.html` drafts in the same Dec 10 session. The build log Part 5 names the studio files (knob v02, closet v03, meme v02).
- **Visual planned before the prose.** The idea doc says "Visual ready: the smart girl curve… audit 100/100". Part 1 of the outline assigns a visual V1–V13 to each section and sets cadence E3, "an image every 150 to 200 words".
- **Visuals Simi asked for during the writing** (idea doc, verbatim, voice):
  - **email meme:** "you could make a meme about if you're a woman who has ever deleted a joke from an email";
  - **knob timeline:** "Put some arrows in beneath each one… a timeline";
  - **knob photo:** "put my picture in that pink circle";
  - **same-joke card:** "put some, like, hair on it so it's a him";
  - **two-posts annotation:** "an arrow that says they're both low key right";
  - **personas:** "the founder, the Wall Street go girl";
  - **proof cards:** "show Christie's visuals too, and John and Alexandra";
  - **four-tips:** "a graphic with these four things… before number one";
  - **coffee spill:** "do a visualization… break it with visuals";
  - **thumbnail:** "the RIP type A woman could be center stage".
- **Text and visuals shaped each other.** Simi's "I don't want performance reviews in it" removed a line from the prose and also killed the V3 concept ("two performance reviews side by side"). That forced the new "same joke" visual (build log Part 5 open item). The tightrope visual was dropped in favour of a hyperlink ("just put a link, hyperlink it").
- **No separate "writing to visuals" brief exists.** The handoff lived in one agent's context plus the outline's V-slots. This is the gap: the studio path has no entry point that reads a draft and proposes visuals. It only receives requests.

### 11.5 Gaps (writing provenance)
1. **Originating Claude chat transcript: NOT FOUND locally.** The surface is inferred to be claude.ai or the desktop app.
2. **Grok QA STANDARD run: no record.** It was still open in the ledger on Dec 16. The article published Dec 12 [VERIFY whether QA ran off-record].
3. **Final pre-publish edits after Dec 11 04:19 UTC (idea doc's last update) are not logged in Eden.** The build log's Dec 12 parts cover the Threads thread only. The edits Simi made to the article between the draft and publishing are UNKNOWN.
4. **Takes written in Simi's voice.** Part 5 flags "I think they're both right" as one "Claude wrote in her voice… Confirm they're hers". No record of her confirmation was found.
