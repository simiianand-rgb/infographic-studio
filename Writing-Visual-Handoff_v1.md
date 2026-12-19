# Writing ↔ Visual handoff · v1 · 2026-12-19

How a piece of writing and the studio make its visuals together. Executable through
`scripts/studio-run.mjs`; this page is the contract, the script is the path.

1. **Read the real source.** Substack/essay draft, Eden note, reel or video script/transcript. If only a
   script or outline was read (no footage, no final draft), the brief says so in `source.full: false`.
2. **Ideate both ways.** The writer marks where the words strain (a comparison, a sequence, a running
   total, many-into-one). The studio proposes beats only where a picture shows something the words cannot
   (scorecard P3). No visual for its own sake; no forced humor (Type A rules apply only to that kind of piece).
3. **Write the brief** (`briefs/<piece>.json`): audience, purpose, surface, and per beat the lesson,
   the reason it is owed, the intent code, where it sits, ground/pillar/heading choices, data or a filled copy.
4. **Run it.** `node scripts/studio-run.mjs briefs/<piece>.json` → selection log, renders, audit,
   text-on-fill check, scorecard per beat. Data templates refuse inputs that do not add up.
5. **Review together.** By-eye lines, real-width legibility and the cold reader are filled by people.
   Feedback goes to the run's review log as per-visual calls; a call becomes a rule only on Simi's word.
6. **Back to the writing.** If a beat could not be drawn, or the picture shows the sentence is wrong,
   the writer revises the sentence, not the picture.

Tested 2026-12-19 on `briefs/test_money-and-credit.json` (invented content): B2 picked worked-ledger from
the register and passed audit 100; C5 hub rendered and failed only on the Walona allowlist (audit.mjs is
another session's dirty file); A4 stopped for a filled copy; a wrong subtotal was refused.

**When the beat needs a device with no template:** set `onMissingDevice` to `"stop"` (flag the gap) or `"draw-untested"` (draw it from the device's written move, pass it as `html`; the run marks it untested). Build a real template only for devices pieces keep calling for. Crosswalk: `device-register/device-crosswalk_v1.json`.
