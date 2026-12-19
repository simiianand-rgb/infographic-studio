# Proposal: wire accent-text-check into audit.mjs (staged, not applied)

Date: 2026-12-19. Author: Claude (Visual MBA audit session). Status: awaiting Simi's yes AND the other
session's commit of `scripts/audit.mjs` (it has uncommitted edits; this session does not touch it).

## Why
`audit.mjs`'s contrast check reads the CSS background of an element's ancestors. Two silent errors on
2026-12-19:
- MISSED: bone numerals drawn on a butter SVG fill on charcoal (~1.18:1) passed.
- FALSE ALARM: dark text inside a full-height pink highlighter swipe reported 1.12:1 against the charcoal
  behind the swipe.

## What exists now
`scripts/accent-text-check.mjs` (new, standalone). It hides all text, screenshots what is painted under
it, and measures every line box of every text node against each background colour covering >= 18% of
that box (WCAG AA: 4.5, or 3 for large).
Negative tests (all behave correctly):
| File | Expected | Result |
|---|---|---|
| outputs/vmba-batch/ledger_butter_charcoal.html (old template) | FAIL numerals | FAIL, 4 numerals 1.18:1 |
| outputs/vmba-batch/NEGTEST_people-charcoal_v01.html | FAIL swipe tops + notes | FAIL, 3 headline lines 1.16:1 + 2 notes 1.41:1 |
| outputs/vmba-batch/people-leave_charcoal.html (fixed) | PASS | PASS |
| people-leave.html, ledger_pink_sand.html, both templates | PASS | PASS |

## The change, when allowed
In `audit.mjs`, after the existing contrast check: run the same pixel method on the already-open page and
add a check `accent-text` (severity HARD, since unreadable text on a fill is a critical R21/R14 failure).
Keep the old `contrast` check but demote it to SOFT once `accent-text` has run clean on all 70 templates,
because the pixel method supersedes it on gradients and SVG fills. Run the full template set before and
after; any newly failing template is a real finding, not a reason to loosen the threshold.
