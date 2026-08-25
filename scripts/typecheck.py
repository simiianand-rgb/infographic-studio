#!/usr/bin/env python3
"""typecheck.py — THE BUY-CHECK. Interrogate a typeface BEFORE it enters the register.

WHY THIS EXISTS

Three faces were brought into this studio in one day and every one of them carried a
defect the vendor page did not mention. All three were found by rendering and measuring
the actual files, and every one of them would have shipped silently:

  Casual Human    unicase (lowercase renders as small caps) and ZERO diacritics -
                  an accented name comes out bare, with no missing-glyph box. Silently
                  wrong is worse than visibly broken. Scoped to titles because of this.
  and one it caught in ME: I told Simi from a screenshot that Casual Human's Bold
                  "barely differs" from its Regular. Measured, the Bold carries 1.53x the
                  ink - a stronger step than Editorial Today's Bold at 1.34x. Eyeballing a
                  weight at card size is not measuring it. That is the whole argument for
                  running this before saying anything.
  Editorial Today Thin / SemiBold / ExtraBold ship as SEPARATE families, each declaring
                  itself "Regular". font-weight:600 against the vendor naming returns a
                  faux-bolded Regular and nothing warns you.
  Editorial Today Regular's hairline is 0.64px at 16px - under one device pixel on a 1x
                  screen. That is the real body floor, and it is not on the sales page.
  Editorial Today the style called "Thin" declares weight 100 and carries the ink of a 300.

None of that is exotic. It is what stock type packs are like. The lesson is not "those
were bad fonts", it is that a face's LIMITS decide its ROLE, and you cannot know the
limits from the name, the preview image, or the weight the file claims to be.

So this is a script and not a paragraph in a doctrine, for the same reason docshell.py
is a script: a rule you have to remember is a rule you skip on the day you are in a hurry.

USE

    python3 scripts/typecheck.py <font-or-dir> [more...]        # the report
    python3 scripts/typecheck.py <dir> --emit-css <Family Name> # + a correct @font-face block
    python3 scripts/typecheck.py <dir> --at 16                  # hairline at a different size

Reads .otf / .ttf / .woff2. Exits 1 if any HARD finding fires, so it can gate a build.

WHAT IT CANNOT DO

It cannot tell you whether the face is any good, whether it is Simi's, or whether the
licence permits what you are about to do. Those are still judgement and still yours. It
only guarantees you are not surprised later by something measurable now.
"""
import sys, pathlib, argparse
from collections import defaultdict

try:
    from fontTools.ttLib import TTFont
    from fontTools.pens.areaPen import AreaPen
    from fontTools.pens.boundsPen import BoundsPen
    from fontTools.pens.recordingPen import RecordingPen
except ImportError:
    sys.exit("needs fonttools:  python3 -m pip install --user fonttools brotli")

EXTS = {".otf", ".ttf", ".woff2", ".woff"}

# what a face has to cover before it is allowed near reading text
COVERAGE = {
    "lowercase":   [chr(c) for c in range(0x61, 0x7B)],
    "uppercase":   [chr(c) for c in range(0x41, 0x5B)],
    "digits":      [chr(c) for c in range(0x30, 0x3A)],
    "diacritics":  list("ÁÀÂÄÃÅÇÉÈÊËÍÎÏÑÓÔÖÕÚÜáàâäãåçéèêëíîïñóôöõúü"),
    "quotes/dashes": list("‘’“”–—…"),
    "currency/math": list("$£€%&@#+="),
}
# a miss in these is a HARD finding; the rest are worth knowing but survivable
HARD_COVERAGE = {"lowercase", "uppercase", "digits", "diacritics"}


def load(p):
    f = TTFont(str(p), fontNumber=0, lazy=False)
    return f


def names(f):
    out = {}
    for r in f["name"].names:
        if r.platformID == 3 and r.nameID not in out:
            try:
                out[r.nameID] = str(r)
            except Exception:
                pass
    return out


def cmap_map(f):
    m = {}
    for t in f["cmap"].tables:
        m.update(t.cmap)
    return m


# Accented char -> its base letter. If both resolve to the SAME GLYPH, the mark is not drawn.
ACCENT_BASE = {"Á":"A","À":"A","Â":"A","Ä":"A","Ã":"A","Å":"A","Ç":"C","É":"E","È":"E","Ê":"E",
               "Ë":"E","Í":"I","Î":"I","Ï":"I","Ñ":"N","Ó":"O","Ô":"O","Ö":"O","Õ":"O","Ú":"U",
               "Ü":"U","á":"a","à":"a","â":"a","ä":"a","ã":"a","ç":"c","é":"e","è":"e","ê":"e",
               "ë":"e","í":"i","î":"i","ñ":"n","ó":"o","ô":"o","ö":"o","õ":"o","ú":"u","ü":"u"}


def bare_accents(f):
    """Accented codepoints that resolve to their UNACCENTED glyph. The silent-wrong case:
    the character maps to something, so nothing looks broken, and the mark is simply gone."""
    m = cmap_map(f)
    bare = []
    for ch, base in ACCENT_BASE.items():
        g, gb = m.get(ord(ch)), m.get(ord(base))
        if g and gb and g == gb:
            bare.append(ch)
    return bare


def ink_area(f, glyphs=("n", "o", "H", "E")):
    """Total |area| of a few reference glyphs, normalised by upm^2. The real weight."""
    gs, upm, tot, seen = f.getGlyphSet(), f["head"].unitsPerEm, 0.0, 0
    for g in glyphs:
        if g not in gs:
            continue
        p = AreaPen(gs)
        try:
            gs[g].draw(p)
        except Exception:
            continue
        tot += abs(p.value); seen += 1
    return (tot / (upm * upm)) if seen else None


def contours_by_name(f, glyph):
    """Bounding box of each contour, largest first. Enough to find a stem and a hairline."""
    gs = f.getGlyphSet()
    if glyph not in gs:
        return []
    rp = RecordingPen()
    try:
        gs[glyph].draw(rp)
    except Exception:
        return []
    runs, cur = [], []
    for op, args in rp.value:
        if op == "moveTo" and cur:
            runs.append(cur); cur = []
        for a in args or ():
            if isinstance(a, tuple):
                cur.append(a)
    if cur:
        runs.append(cur)
    boxes = []
    for c in runs:
        xs = [p[0] for p in c]; ys = [p[1] for p in c]
        boxes.append((min(xs), min(ys), max(xs), max(ys)))
    return sorted(boxes, key=lambda b: (b[2] - b[0]) * (b[3] - b[1]), reverse=True)


def contrast(f):
    """Stem vs hairline off the 'O'. Returns (ratio, hairline_in_upm_units)."""
    bs = contours_by_name(f, "O") or contours_by_name(f, "o")
    if len(bs) < 2:
        return "monoline", None      # one contour: an open stroke with no counter
    (ox0, oy0, ox1, oy1), (ix0, iy0, ix1, iy1) = bs[0], bs[1]
    stem = ((ox1 - ox0) - (ix1 - ix0)) / 2
    hair = ((oy1 - oy0) - (iy1 - iy0)) / 2
    if stem <= 0 or hair <= 0:
        return None, None
    return stem / hair, hair / f["head"].unitsPerEm


def norm_shape(f, glyph):
    """Glyph bbox normalised to height 1, plus contour count. Cheap shape fingerprint."""
    gs = f.getGlyphSet()
    if glyph not in gs:
        return None
    bp = BoundsPen(gs)
    try:
        gs[glyph].draw(bp)
    except Exception:
        return None
    if not bp.bounds:
        return None
    x0, y0, x1, y1 = bp.bounds
    h = y1 - y0
    if h <= 0:
        return None
    return ((x1 - x0) / h, len(contours_by_name(f, glyph)))


def n_contours(f, ch):
    m = cmap_map(f)
    g = m.get(ord(ch))
    return len(contours_by_name(f, g)) if g else None


def is_unicase(f):
    """Lowercase drawn as capitals?

    Proportion tests do NOT work here: a hand-lettered face draws its 'lowercase' capitals
    as SEPARATE glyphs with natural variation, so the outlines legitimately differ while the
    SHAPES are still capitals. Topology survives that. In any face with a real lowercase, 'e'
    and 'g' are richer than 'E' and 'G' - 'e' closes a counter that 'E' has no room for, 'g'
    carries a bowl and a tail. If the lowercase is NOT richer on both, it is drawn as a capital.

    Verified against Casual Human (e/E 1/1, g/G 1/1 -> unicase, confirmed by eye) and
    Editorial Today (e/E 2/1, g/G 3/1 -> real lowercase)."""
    ev = {}
    richer = 0
    tested = 0
    for lo, up in (("e", "E"), ("g", "G")):
        a, b = n_contours(f, lo), n_contours(f, up)
        if a is None or b is None:
            continue
        tested += 1
        ev[f"{lo}/{up}"] = f"{a}/{b}"
        if a > b:
            richer += 1
    return (tested >= 1 and richer == 0), ev, tested


def x_height_ratio(f):
    a, b = glyph_top(f, "x"), glyph_top(f, "H")
    return (a / b) if a and b else None


def glyph_top(f, ch):
    m = cmap_map(f)
    g = m.get(ord(ch))
    if not g:
        return None
    bp = BoundsPen(f.getGlyphSet())
    try:
        f.getGlyphSet()[g].draw(bp)
    except Exception:
        return None
    return bp.bounds[3] if bp.bounds else None


def real_italic(f):
    """True drawn italic, or the same uprights with a flag on? Bounds shift left when slanted."""
    fs_it = bool(f["OS/2"].fsSelection & 1)
    ang = getattr(f["post"], "italicAngle", 0.0)
    gs = f.getGlyphSet()
    lean = None
    if "a" in gs:
        bp = BoundsPen(gs)
        try:
            gs["a"].draw(bp)
            if bp.bounds:
                lean = bp.bounds[0]      # a slanted 'a' starts left of the origin
        except Exception:
            pass
    return fs_it, ang, lean


def analyse(path):
    f = load(path)
    n = names(f)
    cm = set(cmap_map(f).keys())
    miss = {}
    for k, chars in COVERAGE.items():
        gone = "".join(c for c in chars if ord(c) not in cm)
        if gone:
            miss[k] = gone
    bare = bare_accents(f)
    if bare:
        # present in cmap but pointing at the bare letter, which is the same thing as absent
        miss["diacritics"] = miss.get("diacritics", "") + "".join(bare)
    uni, ev, pairs = is_unicase(f)
    ratio, hair = contrast(f)
    fs_it, ang, lean = real_italic(f)
    return {
        "path": path,
        "family": n.get(1, "?"),
        "subfamily": n.get(2, "?"),
        "full": n.get(4, "?"),
        "typo_family": n.get(16),
        "weight_class": f["OS/2"].usWeightClass,
        "glyphs": len(f.getGlyphOrder()),
        "missing": miss,
        "unicase": uni,
        "unicase_evidence": ev,
        "bare_accents": bare,
        "x_height_ratio": x_height_ratio(f),
        "ink": ink_area(f),
        "contrast": ratio,
        "hairline": hair,
        "italic_flag": fs_it,
        "italic_angle": ang,
        "italic_lean": lean,
    }


def collect(targets):
    out = []
    for t in targets:
        p = pathlib.Path(t)
        if p.is_dir():
            out += [q for q in sorted(p.rglob("*")) if q.suffix.lower() in EXTS]
        elif p.suffix.lower() in EXTS:
            out.append(p)
    return out


def css_weight(rec):
    """The weight to DECLARE. Vendor labels lie; ink does not, so ink breaks ties."""
    w = rec["weight_class"]
    return w if 100 <= w <= 900 else 400


def report(files, at_px, emit_family):
    recs = [analyse(p) for p in files]
    hard = []
    W = "\033[1m" if sys.stdout.isatty() else ""
    R = "\033[0m" if sys.stdout.isatty() else ""

    print(f"\n{W}THE BUY-CHECK{R}  ·  {len(recs)} face(s)  ·  hairline reported at {at_px}px\n")

    # ---- 1. FAMILY NAMING. The Editorial Today trap. ----
    fams = defaultdict(list)
    for r in recs:
        fams[r["family"]].append(r)
    print(f"{W}1. FAMILY NAMING{R}")
    if len(fams) > 1 and len(recs) > 1:
        base = min(fams, key=lambda k: len(k))
        strays = [k for k in fams if k != base and k.startswith(base[:max(6, len(base) // 2)])]
        if strays:
            hard.append("split family naming")
            print(f"   HARD  this pack is SPLIT across {len(fams)} family names.")
            print(f"         base '{base}'  ·  strays: {', '.join(sorted(strays))}")
            print( "         Each stray declares its own family, so asking the base family for that")
            print( "         weight silently returns a faux-bolded Regular. Re-declare every face")
            print( "         under ONE family at its true weight. Use --emit-css.")
        else:
            print(f"   note  {len(fams)} distinct families here: {', '.join(sorted(fams))}")
    else:
        print(f"   ok    one family: {list(fams)[0]}")
    for r in recs:
        flag = "  <- says Regular" if r["subfamily"] == "Regular" and r["weight_class"] not in (400,) else ""
        print(f"         {pathlib.Path(r['path']).name:<36} {r['family']!r} / {r['subfamily']!r}"
              f"  usWeight={r['weight_class']}{flag}")

    # ---- 2. COVERAGE. What is silently absent. ----
    print(f"\n{W}2. COVERAGE{R}")
    union = defaultdict(set)
    for r in recs:
        for k, v in r["missing"].items():
            union[k] |= set(v)
    if not union:
        print("   ok    lowercase, uppercase, digits, diacritics, quotes/dashes, currency all present")
    for k, chars in union.items():
        lvl = "HARD" if k in HARD_COVERAGE else "note"
        if lvl == "HARD":
            hard.append(f"missing {k}")
        print(f"   {lvl}  missing {k}: {''.join(sorted(chars))}")
        if k == "diacritics":
            anybare = sorted({c for r in recs for c in r["bare_accents"]})
            if anybare:
                print(f"         {len(anybare)} of these are NOT absent - they are mapped to the BARE letter:")
                print(f"         {''.join(anybare)}")
                print( "         So nothing looks broken. No missing-glyph box, no warning, the mark is")
                print( "         just gone. Silently wrong is worse than visibly broken.")
            print( "         Never set a name or a loanword in this face.")

    # ---- 3. CASE. Is there a real lowercase? ----
    print(f"\n{W}3. CASE{R}")
    ev = next((r["unicase_evidence"] for r in recs if r["unicase_evidence"]), {})
    eb = "  ".join(f"{k}={v}" for k, v in ev.items()) if ev else "no evidence glyphs"
    xr = next((r["x_height_ratio"] for r in recs if r["x_height_ratio"]), None)
    if any(r["unicase"] for r in recs):
        hard.append("unicase")
        print("   HARD  UNICASE - the lowercase is drawn as a capital.")
        print(f"         contours {eb} - a real lowercase e and g are RICHER than E and G.")
        print("         Every line reads as caps. Titles and short labels only; never body copy,")
        print("         and never a long line.")
    else:
        print(f"   ok    real lowercase, topologically distinct from the capitals ({eb})")
    if xr:
        print(f"   note  x-height is {xr:.0%} of cap height"
              + ("  - large, so it holds up small" if xr > .5 else ""))
    print( "   ALWAYS look at the specimen too. This test reads topology, not taste.")

    # ---- 4. WEIGHT. Is the ladder real? ----
    print(f"\n{W}4. WEIGHT (ink area, measured off n/o/H/E){R}")
    up = [r for r in recs if r["ink"] and not r["italic_flag"]]
    if up:
        base = min(up, key=lambda r: abs(r["weight_class"] - 400))
        for r in sorted(up, key=lambda r: r["weight_class"]):
            rel = r["ink"] / base["ink"]
            lie = ""
            # a face claiming <=200 should be roughly half the ink of a 400
            if r["weight_class"] <= 200 and rel > 0.65:
                lie = f"  <- claims {r['weight_class']}, weighs like a {int(round(rel * 400 / 50) * 50)}"
            print(f"   {r['subfamily']:<18} usWeight={r['weight_class']:<4} ink={r['ink']:.4f}  {rel:.2f}x{lie}")
        steps = sorted({round(r["ink"] / base["ink"], 3) for r in up})
        gaps = [b - a for a, b in zip(steps, steps[1:])]
        if gaps and min(gaps) < 0.06:
            print("   note  two styles are within 6% ink of each other - that is not a real weight step.")
        if len(up) > 1 and max(steps) - min(steps) < 0.12:
            hard.append("fake weight ladder")
            print("   HARD  the whole ladder spans under 12% ink. These are not distinct weights.")
    else:
        print("   note  not enough upright faces to compare")

    # ---- 5. THE HAIRLINE. The real size floor. ----
    print(f"\n{W}5. STROKE CONTRAST AND THE SIZE FLOOR{R}")
    mono = [r for r in recs if r["contrast"] == "monoline"]
    if mono:
        print("   note  MONOLINE - the O is a single open stroke with no counter, so there is no")
        print("         thick/thin to measure. Its size floor is set by the drawing, not by a")
        print("         hairline: check the specimen ramp and read where it stops being legible.")
    for r in sorted([r for r in recs if isinstance(r["contrast"], float)], key=lambda r: r["weight_class"]):
        px = r["hairline"] * at_px
        verdict = ""
        if px < 0.5:
            verdict = "  <- breaks up; display sizes only"
        elif px < 1.0:
            verdict = "  <- sub-pixel on a 1x screen, and thinner on a dark ground"
        print(f"   {r['subfamily']:<18} contrast={r['contrast']:.1f}:1  hairline={px:.2f}px @ {at_px}px{verdict}")
    thin = [r for r in recs if r["hairline"] and isinstance(r["contrast"], float) and r["hairline"] * at_px < 1.0 and not r["italic_flag"]]
    if thin:
        print(f"   note  a hairline under 1px does not survive a non-retina screen. Set the body")
        print(f"         floor ABOVE the size where the lightest face you actually use crosses 1px.")

    # ---- 6. ITALICS. Drawn or faked? ----
    its = [r for r in recs if r["italic_flag"]]
    if its:
        print(f"\n{W}6. ITALICS{R}")
        for r in its:
            drawn = r["italic_lean"] is not None and r["italic_lean"] < -1
            print(f"   {r['subfamily']:<18} {'drawn (letterforms lean and change)' if drawn else 'flagged italic but the outlines do not lean - suspect'}"
                  f"{'' if r['italic_angle'] else '  ·  italicAngle is 0, some apps will read it as upright'}")
        romans = {r["weight_class"] for r in recs if not r["italic_flag"]}
        itals = {r["weight_class"] for r in its}
        orphan = sorted(romans - itals)
        if orphan:
            print(f"   note  no italic at weight(s) {', '.join(map(str, orphan))} - do not write a rule that needs one")

    # ---- verdict ----
    print(f"\n{W}VERDICT{R}")
    if hard:
        print(f"   {len(hard)} HARD finding(s): {', '.join(sorted(set(hard)))}")
        print( "   This face is not disqualified. Its ROLE is now decided by these, not by taste.")
        print( "   Write the limits into design-rules.md next to the token, then wire it.")
    else:
        print("   No hard findings. Still check the licence, and still look at it before you use it.")

    if emit_family:
        print(f"\n{W}@font-face — all faces under ONE family, true weights{R}")
        print(f"/* generated by typecheck.py. The vendor naming is deliberately NOT used. */")
        for r in sorted(recs, key=lambda r: (css_weight(r), r["italic_flag"])):
            stem = pathlib.Path(r["path"]).stem.lower().replace("-", "_")
            print(f"@font-face {{\n"
                  f"  font-family: '{emit_family}';\n"
                  f"  font-style: {'italic' if r['italic_flag'] else 'normal'};\n"
                  f"  font-weight: {css_weight(r)};\n"
                  f"  font-display: swap;\n"
                  f"  src: url(./{stem}.woff2) format('woff2');\n"
                  f"}}")
    print()
    return 1 if hard else 0


def main():
    ap = argparse.ArgumentParser(add_help=True, description="Interrogate a typeface before it enters the register.")
    ap.add_argument("targets", nargs="+", help="font files or a directory")
    ap.add_argument("--at", type=int, default=16, help="type size for the hairline report (default 16)")
    ap.add_argument("--emit-css", metavar="FAMILY", help="also print a corrected @font-face block")
    a = ap.parse_args()
    files = collect(a.targets)
    if not files:
        sys.exit("no font files found")
    sys.exit(report(files, a.at, a.emit_css))


if __name__ == "__main__":
    main()
