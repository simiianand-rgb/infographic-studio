#!/usr/bin/env python3
"""DRIFT AUDIT — catch visual drift before a human review would.

Ported from the Lenny corpus study (Reference Library/Craft Studies/Lenny
Rachitsky/), finding 9: two computed numbers caught his 2023-24 drift earlier
than any qualitative review. The numbers are cheap, need no audience, and run on
a folder of files.

  1. DISTINCT DOMINANT COLOURS per period.  His went 18 (2022) -> 26 (2024) as
     the system loosened.
  2. MODAL CROP SHARE.  What fraction of the set shares the single most common
     aspect ratio. His went 71% -> 20% over the same window.
  3. WHITE SHARE.  Pure white as the dominant colour is the tell: it was the
     modal cover colour in exactly his loose years (62%/46%/50%) and near-
     vanished when the system was tight (4%/4%). White is what a frame defaults
     to when nobody made a decision.

Cohesion lives in the ground colour and the crop, not in the artwork (finding 8),
which is why those are the two things measured and the illustration is not.

Run:  python3 scripts/drift_audit.py [folder]
"""
import os, sys, json, datetime
from collections import Counter
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
STUDIO = os.path.dirname(HERE)
DEFAULT = os.path.join(STUDIO, "outputs")
OUT = os.path.join(STUDIO, "Infographic-Studio_Drift-Audit_v1.json")

WHITE_MIN = 244          # a "white" ground: every channel at or above this
NEAR = 18                # two dominant colours within this L1 distance are one colour
CANVAS_AR = 0.8          # 1080x1350 = S3 social card. A POSTER law, not a global one.
# Per-surface expected aspect. S1 is free by definition (an inline figure is
# whatever shape the argument needs) and S2 varies, so only S3 and S4 can be
# judged on aspect at all.
EXPECT = {"S3": 0.8, "S4": 1.778}

# COMPARE WITHIN TIER. Folders prefixed "_" are swatches, mode tests and variant
# probes — they were never meant to obey the poster canvas, and scoring them
# alongside publishable work makes the audit cry drift forever until Simi learns
# to ignore it. The Lenny study made the same move for the same reason: its
# paywall finding only held when tiers were compared within themselves.
def tier(relpath):
    parts = relpath.split(os.sep)
    folder = parts[1] if len(parts) > 1 else ""
    return "experiment" if folder.startswith("_") else "publishable"


def surface_of(png_path):
    """Read the sidecar render.mjs writes. Absent means the file predates the
    sidecar, and an unknown surface is reported as unknown rather than assumed —
    assuming S3 is exactly the error that reported nine inline figures as
    off-canvas."""
    side = os.path.splitext(png_path)[0] + ".json"
    if os.path.exists(side):
        try:
            d = json.load(open(side))
            return d.get("surface"), bool(d.get("surface_declared"))
        except Exception:
            pass
    return None, False


def dominant(path):
    """Dominant colour by area, from the frame's border ring plus a coarse
    sample. Border-weighted on purpose: the GROUND is what carries cohesion,
    not the artwork sitting on it."""
    with Image.open(path) as im:
        im = im.convert("RGB")
        w0, h0 = im.size
        im.thumbnail((160, 160), Image.LANCZOS)
        w, h = im.size
        px = im.load()
        ring = Counter()
        for x in range(w):
            ring[px[x, 0]] += 1
            ring[px[x, h - 1]] += 1
        for y in range(h):
            ring[px[0, y]] += 1
            ring[px[w - 1, y]] += 1
    c = ring.most_common(1)[0][0]
    return c, round(w0 / h0, 3)


def merge(colours):
    """Collapse near-identical dominants so a 1-value render difference does not
    read as a new colour in the count."""
    reps = []
    for c in colours:
        for r in reps:
            if sum(abs(a - b) for a, b in zip(c, r)) <= NEAR:
                break
        else:
            reps.append(c)
    return reps


def main():
    root = sys.argv[1] if len(sys.argv) > 1 else DEFAULT
    files = []
    for dp, _dn, fn in os.walk(root):
        for f in fn:
            if f.lower().endswith((".png", ".webp", ".jpg", ".jpeg")):
                files.append(os.path.join(dp, f))
    if not files:
        print("no renders found in", root)
        return

    recs = []
    for p in sorted(files):
        try:
            c, ar = dominant(p)
        except Exception as e:
            print("  ! unreadable:", os.path.basename(p), e, file=sys.stderr)
            continue
        recs.append({
            "file": os.path.relpath(p, STUDIO),
            "period": datetime.date.fromtimestamp(os.path.getmtime(p)).strftime("%Y-%m"),
            "dominant": "#%02X%02X%02X" % c, "rgb": list(c), "aspect": ar,
            "is_white": all(v >= WHITE_MIN for v in c),
            "tier": tier(os.path.relpath(p, STUDIO)),
        })
        surf, declared = surface_of(p)
        recs[-1]["surface"] = surf
        recs[-1]["surface_declared"] = declared
        exp_ar = EXPECT.get(surf)
        # off_canvas is only meaningful once the surface is known AND that
        # surface actually fixes an aspect.
        recs[-1]["off_canvas"] = (exp_ar is not None and abs(ar - exp_ar) >= 0.02)
        recs[-1]["unjudgeable"] = surf is None

    pub = [r for r in recs if r["tier"] == "publishable"]
    exp = [r for r in recs if r["tier"] == "experiment"]
    periods = {}
    for r in pub:
        periods.setdefault(r["period"], []).append(r)

    rows = []
    for per in sorted(periods):
        g = periods[per]
        distinct = len(merge([tuple(r["rgb"]) for r in g]))
        ar = Counter(r["aspect"] for r in g)
        modal_ar, modal_n = ar.most_common(1)[0]
        white = sum(1 for r in g if r["is_white"])
        rows.append({
            "period": per, "n": len(g),
            "distinct_dominant_colours": distinct,
            "colours_per_10_renders": round(distinct / len(g) * 10, 1),
            "modal_aspect": modal_ar,
            "modal_crop_share": round(modal_n / len(g), 3),
            "distinct_aspects": len(ar),
            "white_share": round(white / len(g), 3),
        })

    print("DRIFT AUDIT   %d renders   %s" % (len(recs), os.path.relpath(root, STUDIO)))
    print("  scored: %d publishable   |   excluded: %d in _experiment folders "
          "(swatches and mode tests do not owe the poster canvas)" % (len(pub), len(exp)))
    print("%-9s %4s  %6s %7s  %6s %7s  %6s" %
          ("period", "n", "colrs", "per10", "aspcts", "modal%", "white%"))
    for r in rows:
        print("%-9s %4d  %6d %7.1f  %6d %6.0f%%  %5.0f%%" %
              (r["period"], r["n"], r["distinct_dominant_colours"], r["colours_per_10_renders"],
               r["distinct_aspects"], r["modal_crop_share"] * 100, r["white_share"] * 100))

    # tells, stated only when the evidence is there
    tells = []
    worst = max(rows, key=lambda r: r["colours_per_10_renders"])
    if worst["colours_per_10_renders"] > 5:
        tells.append("colour spread is high in %s (%.1f distinct dominants per 10 renders) — the "
                     "ground is not locked" % (worst["period"], worst["colours_per_10_renders"]))
    loose = [r for r in rows if r["modal_crop_share"] < 0.6]
    if loose:
        tells.append("modal crop share under 60%% in %s — the canvas is not one size"
                     % ", ".join(r["period"] for r in loose))
    whitey = [r for r in rows if r["white_share"] > 0.15]
    if whitey:
        tells.append("white ground on %s — white is what a frame defaults to when nobody chose"
                     % ", ".join("%s (%.0f%%)" % (r["period"], r["white_share"] * 100) for r in whitey))
    print("\nTELLS:" if tells else "\nTELLS: none — ground and crop are holding")
    for t in tells:
        print("  ·", t)

    unknown = [r for r in pub if r["unjudgeable"]]
    flagged = [r for r in pub if r["off_canvas"] or r["is_white"]]
    print("\nVIOLATIONS (publishable, surface known): %d" % len(flagged))
    print("  A render is judged against ITS OWN surface. S3 expects 0.8, S4 expects 1.778,")
    print("  S1 is free by definition and S2 varies, so neither can fail on aspect.")
    for r in sorted(flagged, key=lambda r: r["file"]):
        why = []
        if r["off_canvas"]:
            why.append("aspect %.3f, not %.1f" % (r["aspect"], CANVAS_AR))
        if r["is_white"]:
            why.append("white ground %s" % r["dominant"])
        print("  · %-52s %s" % (r["file"].replace("outputs/", ""), "; ".join(why)))
    for r in sorted(unknown, key=lambda r: r["file"])[:6]:
        pass
    if unknown:
        print("\nUNJUDGEABLE: %d publishable renders have no surface sidecar (they predate it)."
              % len(unknown))
        print("  Re-render through render.mjs to stamp one, or declare data-surface and rebuild.")
        print("  Reported as unknown, never assumed — assuming S3 is what produced the false")
        print("  off-canvas list on 2026-08-20.")
    ex_flag = sum(1 for r in exp if r["off_canvas"] or r["is_white"])
    print("\n  (%d experiment renders excluded by tier, %d of which would flag)" % (len(exp), ex_flag))

    json.dump({"note": "Drift audit, method ported from the Lenny corpus study findings 8 and 9. "
                       "Cohesion lives in the ground colour and the crop, never the artwork.",
               "generated": datetime.date.today().isoformat(),
               "root": os.path.relpath(root, STUDIO), "periods": rows,
               "scored_publishable": len(pub), "excluded_experiment": len(exp),
               "unjudgeable_no_sidecar": len(unknown),
               "tells": tells,
               "flagged": [r for r in pub if r["off_canvas"] or r["is_white"]],
               "renders": recs},
              open(OUT, "w"), indent=2)
    print("\nwrote:", os.path.relpath(OUT, STUDIO))


if __name__ == "__main__":
    main()
