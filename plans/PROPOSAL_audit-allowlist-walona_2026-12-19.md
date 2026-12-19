# Proposal: admit Walona Handraw to the KEEL (tactile) font allowlist

Status: STAGED, not applied. `scripts/audit.mjs` has another session's uncommitted edits, so this
session does not touch it. Apply after that session commits, on Simi's yes.

Why: Simi picked Walona Handraw ("Heading B") on 2026-12-19 as an opt-in heading with more personality,
via body class `h-personality` on worked-ledger and converging-hub. Without this line every such render
hard-fails font-allowlist.

Change (one line, scripts/audit.mjs, the `tactile:` array): append "Walona Handraw".
Scope note: heading only. Labels and numbers keep the current KEEL fonts.
The font files already ship in assets/fonts (WalonaHandraw-*.otf, walonahandraw_*.woff2); licence status
is not recorded beside them [VERIFY before any external use].
