#!/usr/bin/env python3
"""repin.py — keep the vendored Bible data honest.

THE PROBLEM THIS SOLVES

The gates in this repo read four JSON files that are COPIES. The originals live in the
Infographic Bible inside simi-os, which is upstream and wins on conflict. A copy does not
announce that it has gone stale: the taxonomy gains a surface, the device register gains a
device, and every gate here keeps passing against last month's law while looking authoritative.

So this pins CONTENT, not dates — the same mechanism as simi-os's own freshness.py.

USE

    python3 bible-data/repin.py --check     compare the copies to upstream; exit 1 on drift
    python3 bible-data/repin.py --pull      re-copy from upstream, then re-pin
    python3 bible-data/repin.py             same as --check

--check works with no upstream present (a clone on another machine): it verifies the copies
still match their own pins, which catches local edits, and says upstream was unreachable.
"""

import argparse
import datetime
import hashlib
import json
import os
import shutil
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
SOURCES = os.path.join(HERE, "SOURCES.json")

# Where simi-os sits relative to this repo. Both live under CLAUDE PROJECTS.
DEFAULT_SIMI_OS = os.path.abspath(
    os.path.join(HERE, "..", "..", "Projects", "SIMI OS"))


def sha256(path):
    with open(path, "rb") as fh:
        return hashlib.sha256(fh.read()).hexdigest()


def load():
    with open(SOURCES) as fh:
        return json.load(fh)


def save(doc):
    doc["pinned_at"] = datetime.date.today().isoformat()
    with open(SOURCES, "w") as fh:
        json.dump(doc, fh, indent=2)
        fh.write("\n")


def upstream_root(doc, override):
    base = override or os.environ.get("SIMI_OS") or DEFAULT_SIMI_OS
    return os.path.join(base, doc["upstream_root"])


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--check", action="store_true", help="report drift, exit 1 if any")
    ap.add_argument("--pull", action="store_true", help="re-copy from upstream and re-pin")
    ap.add_argument("--simi-os", help="path to the SIMI OS folder (else $SIMI_OS, else sibling)")
    args = ap.parse_args()

    doc = load()
    root = upstream_root(doc, args.simi_os)
    have_upstream = os.path.isdir(root)

    if args.pull:
        if not have_upstream:
            print(f"FAIL  upstream not found: {root}", file=sys.stderr)
            print("      pass --simi-os <path> or set $SIMI_OS", file=sys.stderr)
            return 1
        changed = []
        for name in sorted(doc["files"]):
            src = os.path.join(root, name)
            if not os.path.isfile(src):
                print(f"FAIL  upstream missing {name}", file=sys.stderr)
                return 1
            dst = os.path.join(HERE, name)
            before = sha256(dst) if os.path.isfile(dst) else None
            shutil.copy2(src, dst)
            after = sha256(dst)
            doc["files"][name]["sha256"] = after
            if before != after:
                changed.append(name)
        save(doc)
        if changed:
            print(f"PULLED  {len(changed)} file(s) changed:")
            for n in changed:
                print(f"  {n}")
            print("\nRe-run the gates. A changed taxonomy can move a glyph floor.")
        else:
            print("PULLED  already identical to upstream; pins refreshed.")
        return 0

    # check mode
    local_drift, upstream_drift = [], []
    for name in sorted(doc["files"]):
        pin = doc["files"][name]["sha256"]
        local = os.path.join(HERE, name)
        if not os.path.isfile(local):
            local_drift.append((name, "MISSING"))
            continue
        if sha256(local) != pin:
            local_drift.append((name, "edited locally, no longer matches its pin"))
        if have_upstream:
            src = os.path.join(root, name)
            if not os.path.isfile(src):
                upstream_drift.append((name, "gone from upstream"))
            elif sha256(src) != pin:
                upstream_drift.append((name, "upstream moved; this copy is stale"))

    for name, why in local_drift:
        print(f"DRIFT  {name}: {why}")
    for name, why in upstream_drift:
        print(f"STALE  {name}: {why}")

    if not have_upstream:
        print(f"note   upstream not checked (not found at {root})")

    if local_drift or upstream_drift:
        print("\nFix: python3 bible-data/repin.py --pull")
        return 1

    print(f"FRESH  {len(doc['files'])} file(s) match upstream, pinned {doc['pinned_at']}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
