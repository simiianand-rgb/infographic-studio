# Is the guidance used, or only stored? Trace, 2026-12-19

Question (Simi via Skydive): are the humor updates made for the Substack article in Infographic Studio and
actually used? Method: follow each rule from where it is written to where a session would select, generate
or check with it. Levels: ENFORCED (a script checks it) · SELECTABLE (a template reachable through
`scripts/templates.mjs`) · ROUTED (the runbook tells a session to read it) · DOCUMENTED ONLY · ABSENT.

## 1. Where the humor rules are written
| Rule | Studio location | Eden location |
|---|---|---|
| Hand-written captions are jokes, not descriptions | `brand/design-rules.md` Substack rule 6 (Dec 8) | ★ Substack playbook 3afc22ed, Part F F-V7 |
| Joke-led then/now split, last panel is the joke, reader's own words in the boxes | `brand/design-rules.md` "Joke-led infographics for Substack" (Dec 9) | playbook Part I visuals queue; voice from ★ CORE c9763b66 moves 13-15 |
| Type A drawing calls 1-17 (intention in title, one vulgar detail, no two-beat captions, chronically online detail, joke numbers allowed) | `brand/design-rules.md` "What Simi changed on the Type A Woman drawings" | playbook "Simi's nuances" Dec 10 log |
| Four rules from template review (numbers black, never describe itself, imagery on every graphic, every subhead means something) | `brand/design-rules.md` §5 (Dec 19) | none found |

## 2. What actually happens to them
| Finding | Evidence | Level |
|---|---|---|
| Every rule above is UNCOMMITTED. HEAD has none of them | `git show HEAD:brand/design-rules.md` → 0 matches for "Joke-led" and "PROOF CARDS"; last commit to the file 80966d1, 2026-11-19; the text sits in another session's working-tree edit | at risk: no backup, not in history |
| The pointer that routes Substack work to them is also uncommitted | `AGENTS.md` line 7 "Substack visuals follow brand/design-rules.md ›…"; `git show HEAD:AGENTS.md` → 0 matches | ROUTED (uncommitted) |
| The runbook does send a session to design-rules.md as the QA rubric | `SKILL.md` lines 9, 93, 138, 158 | ROUTED |
| The generators the rules name are not selectable | `_drafts/` is gitignored (`.gitignore:11`); `serious-woman-*_pl.html`, `loneliness-extras_pl.html`, `nostalgia_pl.html` are not in `templates.mjs` | DOCUMENTED ONLY |
| No script checks a single humor or caption rule | `scripts/audit.mjs`: no joke/caption-tone/self-description check; design-rules §5 says "Not yet machine-checked" | DOCUMENTED ONLY |
| The joke-caption rule is judgement, so it can only be ROUTED + reviewed, never ENFORCED | scorecard has no line for it until today | gap, now closed below |

## 3. Was it used in this session? No.
I worked from my own pilot rules and did not apply the routed rubric. Violations found in my own drafts:
- Hand notes were descriptions, not jokes: "what you keep", "questions asked while you can still answer",
  "your teammate has to guess who to call" (design-rules Substack 6 / F-V7).
- Ledger lede described the figure itself: "Each cost breaks off the end of the bar…" (design-rules §5.2).
  FIXED: lede now states the finding ("Fees, tools, help and tax take almost half before a dollar is yours").
- Hub lede described the figure ("Each box is a separate input; the one marked…"). FIXED.
- Hub kicker "Guide · Money basics · 2" is an eyebrow in function (eyebrow ban, exemption for templates ended
  2026-12-19); audit.mjs missed it because the class is `.kicker`, not `.eyebrow`. FIXED (removed).
- Ledger numbers on charcoal were not black (§5.1). FIXED (numbers use --r-on-accent).
- Final ledger note is now "what you brag about": a joke attempt, UNVERIFIED with Simi.

## 4. Conflict surfaced, not resolved
Type A rule 2 (tell characters apart by hair, tie, dress) vs `figure-marks.js` (no gender cues). Logged as an
OPEN CONFLICT in Device-Combination-Rules §6c. Simi decides.

## 5. What closes the gaps (proposals, owner's yes needed)
1. The other session commits `brand/design-rules.md` and `AGENTS.md` (by explicit path) so the rules exist in history.
2. Scorecard line for caption voice (added today as part of the revised scorecard: R11/R18 evidence plus a
   caption check, see Visual-QA-Scorecard_v1.md) — judgement, reviewed, not machine-checked.
3. Promote the Substack `_pl` drafts that Simi approved into `templates/` with INTENT/DEVICE headers so they become selectable.
4. A cheap mechanical check for self-describing copy ("bar", "box", "arrow", "this chart") in ledes is possible in audit.mjs once it is committed.
The live article trace (Type A, Dec 12) runs separately and is appended when complete.
