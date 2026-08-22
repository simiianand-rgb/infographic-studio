#!/usr/bin/env python3
"""docshell.py — dress a deliverable HTML in the full palette set and the picker.

THE LAW (2026-08-22, Simi's ruling): every HTML generated for her, internal or
external, ships with EVERY mode in brand/doc-modes.css and a visible picker. She
clicks and chooses; the generator does not choose for her.

This script is how that gets enforced instead of remembered. It injects:

  1. @font-face for Instrument Serif (roman + italic) and Inter, base64-embedded
     so the file stays self-contained with no external requests.
  2. Every palette in brand/doc-modes.css, verbatim.
  3. The mode bar markup plus the picker script, which honours
     prefers-color-scheme on first load and remembers the choice per document.

USE

    python3 scripts/docshell.py <file.html> [more.html ...]
    python3 scripts/docshell.py --check <file.html>     # verify, change nothing

It is IDEMPOTENT. Re-running replaces the injected block rather than stacking, so
it is safe to run on every save and safe to run after editing doc-modes.css: that
is how a palette change propagates to documents already written.

WRITING A DOCUMENT FOR THIS

Do not define --paper, --ink, --mark or any palette variable in the document.
Use them. The document owns layout and content; this owns colour and type. A
document that hard-codes a hex will not re-colour, which is the one failure this
whole mechanism exists to prevent.
"""
import base64, pathlib, re, sys

HERE  = pathlib.Path(__file__).resolve().parent
STUDIO= HERE.parent
MODES = STUDIO / "brand" / "doc-modes.css"
FONTS = STUDIO / "assets" / "fonts"

FACES = [
    ("Instrument Serif", "normal", "400",     "instrumentserif_latin.woff2"),
    ("Instrument Serif", "italic", "400",     "instrumentserif_latin_italic.woff2"),
    ("Inter",            "normal", "100 900", "inter_6.woff2"),
]

OPEN, CLOSE = "<!--docshell:start-->", "<!--docshell:end-->"
BAR_OPEN, BAR_CLOSE = "<!--docshell:bar-->", "<!--docshell:/bar-->"

ORDER = ["midnight", "ink", "porcelain", "slate", "oxblood", "forest"]
LABEL = {"midnight":"Midnight","ink":"Ink","porcelain":"Porcelain",
         "slate":"Slate","oxblood":"Oxblood","forest":"Forest"}


def font_css():
    out = []
    for fam, style, weight, fn in FACES:
        p = FONTS / fn
        if not p.exists():
            raise SystemExit(f"missing font {p}. docshell cannot make a self-contained file without it.")
        b64 = base64.b64encode(p.read_bytes()).decode()
        out.append(f"@font-face{{font-family:'{fam}';font-style:{style};font-weight:{weight};"
                   f"font-display:swap;src:url(data:font/woff2;base64,{b64}) format('woff2')}}")
    return "\n".join(out)


def bar_html():
    btns = "".join(f'<button data-m="{m}">{LABEL[m]}</button>' for m in ORDER)
    return f"""{BAR_OPEN}
<div class="modebar" role="group" aria-label="Colour mode"><span>MODE</span>{btns}</div>
<script>
(function(){{
  var r=document.documentElement,K='docshell-mode',
      valid={ORDER!r}.map(String);
  var saved=null; try{{saved=localStorage.getItem(K)}}catch(e){{}}
  var m=(saved&&valid.indexOf(saved)>-1)?saved
        :(matchMedia('(prefers-color-scheme: light)').matches?'porcelain':'midnight');
  r.dataset.mode=m;
  var bs=[].slice.call(document.querySelectorAll('.modebar button'));
  function paint(){{bs.forEach(function(b){{
    var on=b.dataset.m===r.dataset.mode;
    b.classList.toggle('on',on); b.setAttribute('aria-pressed',on);}});}}
  bs.forEach(function(b){{b.onclick=function(){{
    r.dataset.mode=b.dataset.m; try{{localStorage.setItem(K,b.dataset.m)}}catch(e){{}} paint();}};}});
  paint();
}})();
</script>
{BAR_CLOSE}"""


def strip(h):
    h = re.sub(re.escape(OPEN)+r".*?"+re.escape(CLOSE), "", h, flags=re.S)
    h = re.sub(re.escape(BAR_OPEN)+r".*?"+re.escape(BAR_CLOSE), "", h, flags=re.S)
    return h


def shell(h):
    h = strip(h)
    block = f"{OPEN}\n<style id=\"docshell\">\n{font_css()}\n\n{MODES.read_text()}\n</style>\n{CLOSE}"
    if "</head>" in h:
        h = h.replace("</head>", block + "\n</head>", 1)
    else:
        raise SystemExit("no </head> to inject into")
    m = re.search(r"<body[^>]*>", h)
    if not m:
        raise SystemExit("no <body> to inject the picker into")
    h = h[:m.end()] + "\n" + bar_html() + h[m.end():]
    return h


def audit(h, name):
    bad = []
    if OPEN not in h: bad.append("no docshell block")
    if "modebar" not in h: bad.append("no picker")
    for mode in ORDER:
        if f'data-mode="{mode}"' not in h: bad.append(f"missing mode {mode}")
    # a document must not define palette roles itself
    body = strip(h)
    for role in ("--paper:", "--ink:", "--mark:", "--alarm:"):
        if role in body:
            bad.append(f"document hard-codes {role.rstrip(':')} outside the shell")
    # WARN, not fail: literal hexes outside the shell will not re-colour when the mode
    # changes. Some are legitimate (a specimen showing another register's real values), so
    # this reports rather than blocks. Read the list and confirm each one is deliberate.
    strip_fonts = re.sub(r"src:url\(data:font[^)]*\)", "", body)
    hexes = sorted(set(re.findall(r"#[0-9A-Fa-f]{6}\b", strip_fonts)))
    print(("FAIL  " if bad else "PASS  ") + name + ("  ·  " + "; ".join(bad) if bad else ""))
    if hexes:
        print("      WARN literal hexes outside the shell (will not re-colour): " + " ".join(hexes))
    return not bad


def main(argv):
    check = "--check" in argv
    files = [a for a in argv if not a.startswith("-")]
    if not files:
        raise SystemExit(__doc__)
    ok = True
    for f in files:
        p = pathlib.Path(f)
        h = p.read_text()
        if check:
            ok &= audit(h, p.name)
            continue
        out = shell(h)
        p.write_text(out)
        print(f"shelled  {p.name}  ·  {len(ORDER)} modes  ·  {round(len(out)/1024)} KB")
        ok &= audit(out, p.name)
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
