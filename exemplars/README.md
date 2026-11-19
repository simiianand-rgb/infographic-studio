# exemplars/ — one proven render per template

These are not a gallery. They exist so a model that has never rendered anything here can see
what each template actually produces before it writes one, and so a render done in another tool
can be compared against a known-good result.

**Pairing is by filename.** `exemplars/gap-rows.png` is what `templates/gap-rows.html` produces.
No index to keep in sync.

## How this set was chosen

Mechanically, so it can be rebuilt without taste entering:

1. newest PNG in `outputs/<template>/`
2. else newest in the alias dir — `handdrawn-* → _hd-*`, `tactile-* → _tz-*`, or `_<template>/`
3. else newest in any `outputs/*<template>*/`, preferring the plain `_test-` base render over a
   skin variant (`_dk-` dark, `_feed-`, `_promote-`), because an exemplar that shows a variant
   teaches the wrong default

64 of 68 templates resolved — 60 by exact or alias match, 4 by fuzzy.

`outputs/` itself is not in this repo (it is 588M of superseded variant tests and stays on the
machine that rendered it). To rebuild this set you need that folder present.

## The four templates with no render

```
tactile-comparison
tactile-numbered
tactile-stat
tactile-timeline
```

Nothing in `outputs/` matches these, which means **they have never been rendered** — they are
unproven, not merely unexemplified. Treat them as drafts until one renders and passes the gates.
The rest of the `tactile-*` family (`tactile-quote`) did resolve.

## Caveat

An exemplar is a record of what the template produced on the date it ran, not a guarantee of
what it produces now. If a template changed after its exemplar was captured, the PNG is stale.
The gates, not this folder, decide whether a render is good.
