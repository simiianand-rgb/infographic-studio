#!/usr/bin/env python3
"""make-device-shelf.py — render DEVICE-SHELF.md from the vendored Kleon extraction.

WHY THIS EXISTS

SKILL.md step 3b says look up the DEVICE before the template, because the shelf holds more
moves than the template folder does. Upstream that lookup ran through `shelf_audit.py`, which
needs the Bible's source images, its catalogue twin and the simi-os index — none of which
travel. A tool that cannot run is worse than no tool, so the audit stayed upstream and the
LOOKUP became a flat markdown table any model can read, including one that cannot run code.

    python3 bible-data/make-device-shelf.py

Reads `Infographic-Bible_Kleon-Extraction_v1.json` beside it, writes `DEVICE-SHELF.md`.
Run it after `repin.py --pull` brings a newer extraction down.
"""

import collections
import json
import pathlib
import sys

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent
SRC = HERE / "Infographic-Bible_Kleon-Extraction_v1.json"
OUT = HERE / "DEVICE-SHELF.md"


def main():
    if not SRC.exists():
        print(f"FAIL  missing {SRC.name}; run repin.py --pull", file=sys.stderr)
        return 1

    shelf = json.loads(SRC.read_text())["device_shelf"]
    devs, laws = shelf["devices"], shelf["laws"]
    templates = {p.stem for p in (REPO / "templates").glob("*.html")}

    o = []
    o.append(f"# Device shelf — {len(devs)} devices, {len(laws)} laws\n")
    o.append(f"Generated from `bible-data/{SRC.name}` (`device_shelf`). "
             "Do not hand-edit; regenerate with `make-device-shelf.py`.\n")
    o.append("**Read this before you open `templates/`.** SKILL.md step 3b: the shelf holds more "
             "moves than the template folder does, and each `device` line is written so you can "
             "execute it without seeing the source image. A device with no template is normal — "
             "building it into one is a small job inside the run.\n")
    o.append("`intent` codes are the A1–D7 taxonomy in `visuals.md` §1 and "
             "`bible-data/Infographic-Bible_Intents_v1.json`.\n")

    o.append("\n## Laws\n")
    o.append("These constrain every device below.\n")
    for l in laws:
        o.append(f"\n**{l['id']} · {l['law']}**\n")
        if l.get("note"):
            o.append(f"\n{l['note']}\n")

    counts = collections.Counter(x.get("status", "?") for x in devs)
    o.append("\n## Devices\n\nStatus counts: "
             + ", ".join(f"{k} {v}" for k, v in sorted(counts.items())) + "\n")
    o.append("\n| id | device | intent | status | template here |\n|---|---|---|---|---|\n")

    def key(r):
        digits = "".join(c for c in r["id"] if c.isdigit())
        return (r["id"][0], int(digits or 0))

    for x in sorted(devs, key=key):
        ints = " ".join(x.get("intent") or []) or "—"
        name = x.get("name", "")
        body = (x.get("device") or "").replace("|", "\\|")
        slug = name.lower().replace(" ", "-").replace("’", "").replace("'", "")
        match = slug if slug in templates else ""
        o.append(f"| `{x['id']}` | **{name}** — {body} | {ints} | {x.get('status', '?')} | "
                 f"{'`' + match + '`' if match else '—'} |\n")

    na = shelf.get("not_a_device") or []
    if na:
        o.append(f"\n## Ruled NOT a device ({len(na)})\n\n")
        o.append("Kept so nobody re-decodes them hoping for a move.\n\n")
        for x in na:
            if isinstance(x, dict):
                o.append(f"- {x.get('what') or x.get('id') or x}: {x.get('why', '')}\n")
            else:
                o.append(f"- {x}\n")

    OUT.write_text("".join(o))
    print(f"wrote {OUT.relative_to(REPO)}  ({len(devs)} devices, {len(laws)} laws)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
