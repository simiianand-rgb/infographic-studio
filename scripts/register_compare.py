#!/usr/bin/env python3
"""REGISTER COMPARE — engine vs skin, and the mode matrix.

Renders the same template markup against the original scrape, then twice more in
two independently-chosen MODE combinations. Two outputs, never one: a pipeline
that hands back a single option has made the editorial choice on Simi's behalf.

Three orthogonal axes compose on top of a register — accent, surface, hand — so
one template and one register still produce a set to choose from rather than a
single answer.

If a template only looks right in one register or one mode, the template is
wrong: it is holding a literal colour, a font name, or an assumption about the
ground somewhere.

Run:  python3 scripts/register_compare.py
"""
import base64, datetime, io, json, math, os, re

HERE = os.path.dirname(os.path.abspath(__file__))
STUDIO = os.path.dirname(HERE)
OS_ROOT = os.path.abspath(os.path.join(STUDIO, "..", ".."))
BIBLE = os.path.join(OS_ROOT, "Reference Library", "Craft Studies", "Infographic Bible")
LEDGER = os.path.join(BIBLE, "Infographic-Bible_Intake-Ledger_v1.json")
FONTS = os.path.join(STUDIO, "assets", "fonts")
REG = os.path.join(STUDIO, "registers")
OUT = os.path.join(BIBLE, "Infographic-Bible_Register-Compare_v1.html")
DUMP = os.path.join(OS_ROOT, "Finished Work", "HTML Dump", "Infographic-Bible_Register-Compare_v1.html")

WANT_FAMILIES = ["Archivo Black", "Bricolage Grotesque", "Fraunces", "Caveat", "Space Grotesk"]


def embed_fonts():
    css_path = os.path.join(FONTS, "fonts.css")
    if not os.path.exists(css_path):
        return "", []
    src = open(css_path).read()
    blocks = re.findall(r"@font-face\s*\{[^}]*\}", src)
    out, got = [], []
    for fam in WANT_FAMILIES:
        best = next((b for b in blocks if ("'%s'" % fam) in b and "U+0000-00FF" in b), None)
        if not best:
            continue
        m = re.search(r"url\(\./([^)]+\.woff2)\)", best)
        if not m or not os.path.exists(os.path.join(FONTS, m.group(1))):
            continue
        b64 = base64.b64encode(open(os.path.join(FONTS, m.group(1)), "rb").read()).decode()
        out.append(re.sub(r"unicode-range:[^;]+;", "",
                          best.replace(m.group(0), "url(data:font/woff2;base64,%s)" % b64)))
        got.append(fam)
    return "\n".join(out), got


def thumb(item_id, max_w=520):
    from PIL import Image
    led = json.load(open(LEDGER))
    root = os.path.expanduser(led["intake_root"])
    rec = next((i for i in led["items"] if i["id"] == item_id), None)
    if not rec:
        return None
    p = os.path.join(root, rec["path"])
    if not os.path.exists(p):
        return None
    with Image.open(p) as im:
        im = im.convert("RGB")
        if im.width > max_w:
            im = im.resize((max_w, round(im.height * max_w / im.width)), Image.LANCZOS)
        buf = io.BytesIO()
        im.save(buf, "WEBP", quality=80)
    return "data:image/webp;base64," + base64.b64encode(buf.getvalue()).decode()


# ---------------------------------------------------------------- templates
# ROLE VARIABLES ONLY. No hex, no font names, no assumption about the ground.
# h-hand / h-tilt mark what the LOOSE mode is allowed to touch: containers,
# bubbles, rules, circles. Never a bar, a value or a numeral (§14 role contract:
# the insight layer stays exact; §17a: the same wobble reads sloppy on data).

TPL_CSS = """
.t{width:640px;height:520px;position:relative;overflow:hidden;
   background:var(--r-ground);color:var(--r-ink);
   font-family:var(--r-label);padding:32px 34px 28px}
.t::after{content:"";position:absolute;inset:0;pointer-events:none;
   background-image:var(--r-texture);mix-blend-mode:multiply;opacity:.42}
.t--alt{background:var(--r-ground-alt)}
.t h2{font-family:var(--r-display);font-weight:var(--r-display-weight);
   letter-spacing:var(--r-display-track);text-transform:var(--r-display-case);
   font-size:33px;line-height:1.02;margin:0 0 4px}
.t .sub{font-size:13.5px;color:var(--r-ink-soft);margin-bottom:20px}
.voice{font-family:var(--r-voice);text-transform:var(--r-voice-case);font-weight:700;line-height:1.05}
.foot{position:absolute;left:34px;right:34px;bottom:14px;display:flex;
   justify-content:space-between;font-size:11px;color:var(--r-ink-soft)}

/* --- ghost-bar (B1) --- */
.gb{display:flex;align-items:flex-end;gap:15px;height:296px;
    border-bottom:var(--r-stroke) solid var(--r-ink)}
.gb .col{flex:1;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;height:100%}
.gb .val{font-family:var(--r-display);font-weight:var(--r-display-weight);font-size:15px;margin-bottom:5px}
.gb .bar{width:100%;background:var(--r-accent);border:var(--r-stroke) solid var(--r-ink);
    border-bottom:0;border-radius:var(--r-radius) var(--r-radius) 0 0}
.gb .ghost{width:100%;background:var(--r-accent);opacity:.34;
    border:var(--r-stroke) dashed var(--r-ink);border-bottom:0;
    border-radius:var(--r-radius) var(--r-radius) 0 0;position:relative}
.gb .ghost .real{position:absolute;left:calc(var(--r-stroke)*-1);right:calc(var(--r-stroke)*-1);
    bottom:0;background:var(--r-accent);border:var(--r-stroke) solid var(--r-ink);border-bottom:0;
    border-radius:var(--r-radius) var(--r-radius) 0 0}
.gb .yr{margin-top:7px;font-size:13px;color:var(--r-ink-soft)}
.gb .pj{font-size:11px;color:var(--r-ink-soft);font-style:italic}

/* --- bubble-cards (A5) --- */
.bc{display:flex;gap:15px;margin-top:32px}
.bc .card{flex:1;background:var(--r-surface);border:var(--r-stroke) solid var(--r-ink);
   border-radius:var(--r-radius);box-shadow:var(--r-shadow);padding:50px 15px 17px;position:relative}
.bc .bub{position:absolute;top:-28px;left:8px;right:8px;
   border:var(--r-stroke) solid var(--r-ink);border-radius:calc(var(--r-radius) * .8);
   padding:8px 10px 9px;font-size:17px;text-align:center;color:var(--r-on-accent)}
.bc .card:nth-child(1) .bub{background:var(--r-accent)}
.bc .card:nth-child(2) .bub{background:var(--r-accent-2)}
.bc .card:nth-child(3) .bub{background:var(--r-accent-3)}
.bc .nm{font-family:var(--r-display);font-weight:var(--r-display-weight);
   text-transform:var(--r-display-case);letter-spacing:var(--r-display-track);
   font-size:20px;line-height:1.05;margin-bottom:7px}
.bc .dk{font-size:12.5px;color:var(--r-ink-soft);line-height:1.35}

/* --- ranked-bars (B3) --- */
.rb .row{display:flex;align-items:center;gap:11px;padding:6.5px 0;
   border-bottom:1px solid color-mix(in srgb, var(--r-ink) 16%, transparent)}
.rb .n{width:29px;height:29px;flex:0 0 29px;border:var(--r-stroke) solid var(--r-ink);
   border-radius:50%;display:flex;align-items:center;justify-content:center;
   font-family:var(--r-voice);font-size:21px;font-weight:700;line-height:1}
.rb .fw{flex:0 0 30px;display:flex;align-items:center}
.rb .mk{font-family:var(--r-label);font-size:10px;font-weight:700;letter-spacing:.06em;
   background:var(--r-accent-3);color:var(--r-on-accent);border:1px solid var(--r-ink);
   border-radius:4px;padding:2px 4px;line-height:1}
.rb .lb{width:162px;flex:0 0 162px;font-size:13.5px;font-weight:600}
.rb .v{width:54px;flex:0 0 54px;text-align:right;font-size:13px;color:var(--r-ink-soft);
   font-variant-numeric:tabular-nums}
.rb .track{flex:1}
.rb .fill{height:18px;background:var(--r-accent);border:var(--r-stroke) solid var(--r-ink);
   border-radius:calc(var(--r-radius) * .5)}

/* --- credibility-stack (P1, proposed) --- */
.cs{display:flex;flex-direction:column;gap:11px;margin-top:6px}
.cs .q{background:var(--r-surface);border:var(--r-stroke) solid var(--r-ink);
   border-radius:var(--r-radius);padding:12px 15px 13px;box-shadow:var(--r-shadow)}
.cs .who{display:flex;align-items:center;gap:9px;margin-bottom:6px}
.cs .av{width:26px;height:26px;border-radius:50%;background:var(--r-accent);
   border:var(--r-stroke) solid var(--r-ink);flex:0 0 26px}
.cs .nm{font-size:13px;font-weight:700}
.cs .ti{font-size:11.5px;color:var(--r-ink-soft)}
.cs .tx{font-size:14px;line-height:1.35}
.cs .q:last-child .tx{font-size:17px;font-weight:700}

/* --- failure-rail (C2) --- */
.fr{display:flex;gap:16px;margin-top:4px}
.fr .spine{width:300px;flex:0 0 300px;display:flex;flex-direction:column;gap:9px}
.fr .step{background:var(--r-surface);border:var(--r-stroke) solid var(--r-ink);
   border-radius:calc(var(--r-radius) * .7);padding:9px 12px;font-size:13px;font-weight:600;position:relative}
.fr .step small{display:block;font-weight:400;font-size:11px;color:var(--r-ink-soft)}
.fr .step.end{background:var(--r-alarm);color:var(--r-on-alarm);border-color:var(--r-alarm)}
.fr .fails{flex:1;display:flex;flex-direction:column;gap:9px;padding-top:2px}
.fr .fail{font-family:var(--r-voice);text-transform:var(--r-voice-case);font-weight:700;
   font-size:19px;line-height:1.02;color:var(--r-ink);
   background:color-mix(in srgb, var(--r-accent) 26%, transparent);
   border-radius:calc(var(--r-radius) * .5);padding:6px 9px}
.fr .star{position:absolute;left:-19px;top:9px;font-size:13px;color:var(--r-accent-2)}

/* --- loop-ring (C2) --- */
.lr{position:absolute;inset:0}
.lr .ring{position:absolute;left:0;top:0;z-index:0}
.lr .node,.lr .eye{z-index:2}
.lr .eye{position:absolute;left:50%;top:52%;transform:translate(-50%,-50%);
   width:210px;text-align:center;font-family:var(--r-display);
   font-weight:var(--r-display-weight);text-transform:var(--r-display-case);
   letter-spacing:var(--r-display-track);font-size:27px;line-height:1.02}
.lr .node{position:absolute;width:132px;transform:translate(-50%,-50%);text-align:center}
.lr .dot{width:44px;height:44px;margin:0 auto 7px;border-radius:50%;
   background:var(--r-accent);border:var(--r-stroke) solid var(--r-ink);
   display:flex;align-items:center;justify-content:center;
   color:var(--r-on-accent)}
.lr .dot .ic{display:block}
.lr .cap{font-family:var(--r-voice);text-transform:var(--r-voice-case);font-weight:700;
   font-size:18px;line-height:1.02}
"""

SVG_FILTER = """
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<filter id="wob" x="-6%" y="-6%" width="112%" height="112%" filterUnits="objectBoundingBox">
  <feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="2" seed="7" result="n"/>
  <feDisplacementMap in="SourceGraphic" in2="n" scale="3.4" xChannelSelector="R" yChannelSelector="G"/>
</filter></defs></svg>"""


ICONS = {
 "chart":  "<rect x=5 y=12 width=4 height=7/><rect x=11 y=7 width=4 height=12/><rect x=17 y=3 width=4 height=16/>",
 "tag":    "<path d='M3 11l8-8h9v9l-8 8z'/><circle cx=16 cy=8 r=1.6/>",
 "wrench": "<path d='M18 4a5 5 0 0 0-6.5 6.4L4 18l2 2 7.6-7.5A5 5 0 0 0 20 6z'/>",
 "pen":    "<path d='M4 20l1-4 11-11 3 3-11 11z'/><path d='M14 7l3 3'/>",
 "check":  "<rect x=4 y=3 width=16 height=18 rx=2/><path d='M8 9l2 2 4-4'/><path d='M8 16h8'/>",
 "loop":   "<path d='M5 12a7 7 0 0 1 12-4.9'/><path d='M19 12a7 7 0 0 1-12 4.9'/><path d='M17 3v4h-4'/><path d='M7 21v-4h4'/>",
}
# Entity marks. NOT flags: an accurate flag at 20px is a grey smudge (stroked
# detail disappears below roughly 24px) and its colours are borrowed colour,
# which the batch showed this system stands down for. A two-letter chip carries
# the same identity — WHICH place this row is — in the register's own language,
# stays legible at any size, and recolours with the mode like everything else.
MARKS = {"US": "US", "RM": "RE", "IN": "IN", "UK": "UK", "SG": "SG", "IL": "IL"}


def mark(code):
    return "<span class=mk>%s</span>" % MARKS[code]


def icon(name, size=20):
    return ("<svg class=ic viewBox='0 0 24 24' width=%d height=%d fill=none "
            "stroke='currentColor' stroke-width=1.9 stroke-linecap=round "
            "stroke-linejoin=round>%s</svg>" % (size, size, ICONS[name]))

def flag(code):
    return ("<svg class=fl viewBox='0 0 24 16' width=22 height=15 fill=none "
            "stroke='currentColor' stroke-width=1 vector-effect=non-scaling-stroke>%s</svg>"
            % FLAGS[code])

LAYOFFS = [("2020", 119585, .28), ("2021", 24761, .06), ("2022", 243952, .57),
           ("2023", 429608, 1.0), ("2024", 238771, .56)]
ROWS = [("San Francisco Bay Area", 1046, 1.0, "US"), ("Remote (United States)", 718, .69, "RM"),
        ("Seattle", 610, .58, "US"), ("New York City", 443, .42, "US"),
        ("Bengaluru, India", 323, .31, "IN"), ("London, UK", 235, .22, "UK"),
        ("Singapore", 212, .20, "SG"), ("Tel Aviv, Israel", 162, .155, "IL")]
QUOTES = [("Kevin Weil", "OpenAI CPO",
           "Writing evals is going to become a core skill for product managers."),
          ("Mike Krieger", "Anthropic CPO",
           "If there is one thing we can teach people, it&rsquo;s that writing evals is the most important thing."),
          ("Greg Brockman", "@gdb", "evals are surprisingly often all you need")]
STEPS = [("Figure out which tool to call", "tool selection eval", True, "calls the wrong tool"),
         ("Search API", "function calling eval", False, "constructs search incorrectly"),
         ("Use context", "RAG eval", True, "retrieves the wrong context"),
         ("Construct a response", "tone eval", True, "jailbroken, or inappropriate"),
         ("Overall correctness", "correctness eval", False, "unhappy user")]
LOOP = [("COLLECT DATA FROM PRODUCTION", "chart"), ("ADD HUMAN LABELS", "tag"),
        ("CREATE DATASET OF FAILURE MODES", "wrench"), ("WRITE YOUR EVAL", "pen"),
        ("TEST IT ON THE DATASET", "check"), ("ITERATE ON AGENT + EVAL", "loop")]


def tpl_ghostbar():
    cols = ['<div class=col><div class=val>{v:,}</div><div class=bar style="height:{h}%"></div>'
            '<div class=yr>{y}</div></div>'.format(v=v, h=round(f * 100), y=y) for y, v, f in LAYOFFS]
    cols.append('<div class=col><div class=val>153,979</div><div class=pj>(projected)</div>'
                '<div class=ghost style="height:36%"><div class=real style="height:64%"></div></div>'
                '<div class=yr>2025</div></div>')
    return ('<div class="t"><h2>Tech employees impacted by layoffs</h2>'
            '<div class=sub>As of May 2, 2025</div><div class=gb>' + "".join(cols) + '</div>'
            '<div class=foot><span>source mark</span><span>publisher mark</span></div></div>')


def tpl_bubbles():
    cards = [("&ldquo;I identify with you&rdquo;", "The &ldquo;Problem&rdquo; founder",
              "Started a company to solve their own problem"),
             ("&ldquo;I trust you&rdquo;", "The &ldquo;Insight&rdquo; founder",
              "Started a company to solve a problem only they saw"),
             ("&ldquo;I&rsquo;d follow you&rdquo;", "The &ldquo;Vision&rdquo; founder",
              "Started a company because they imagined a better world")]
    html = "".join('<div class="card h-hand"><div class="bub voice h-tilt">{b}</div>'
                   '<div class=nm>{n}</div><div class=dk>{d}</div></div>'.format(b=b, n=n, d=d)
                   for b, n, d in cards)
    return ('<div class="t t--alt"><h2>The three founder archetypes</h2>'
            '<div class=bc>' + html + '</div></div>')


def tpl_ranked():
    rows = "".join('<div class=row><div class="n h-hand h-round">{i}</div>'
                   '<div class=fw>{g}</div><div class=lb>{l}</div>'
                   '<div class=v>{v:,}</div><div class=track>'
                   '<div class=fill style="width:{w}%"></div></div></div>'
                   .format(i=i + 1, g=mark(c), l=l, v=v, w=round(f * 100))
                   for i, (l, v, f, c) in enumerate(ROWS))
    return ('<div class="t"><h2>Top PM job locations</h2><div class=sub>Open roles, May 2025</div>'
            '<div class=rb>' + rows + '</div></div>')


def tpl_credibility():
    qs = "".join('<div class="q h-hand"><div class=who><div class="av h-hand h-round"></div>'
                 '<div><div class=nm>{n}</div><div class=ti>{t}</div></div></div>'
                 '<div class=tx>{q}</div></div>'.format(n=n, t=t, q=q) for n, t, q in QUOTES)
    return ('<div class="t t--alt"><h2>Why evals matter</h2>'
            '<div class=sub>The people building the models, in their own words</div>'
            '<div class=cs>' + qs + '</div></div>')


def tpl_failrail():
    spine, fails = [], []
    for name, sub, star, fail in STEPS:
        spine.append('<div class="step h-hand">{s}{n}<small>{u}</small></div>'.format(
            s='<span class=star>&#9733;</span>' if star else "", n=name, u=sub))
        fails.append('<div class="fail h-tilt">{f}</div>'.format(f=fail))
    spine.append('<div class="step end h-hand">Agent books trip to San Diego</div>')
    fails.append('<div class="fail h-tilt-alt">poor business outcome</div>')
    return ('<div class="t"><h2>What could go wrong</h2>'
            '<div class=sub>Trip planning &middot; &#9733; = judged step</div>'
            '<div class=fr><div class=spine>' + "".join(spine) + '</div>'
            '<div class=fails>' + "".join(fails) + '</div></div></div>')


def tpl_loopring():
    """The arrows are not decoration. Six discs evenly spaced is a hexagon; the
    arcs between them are what make it a LOOP with a direction. Drawn as arcs on
    the same radius so the eye follows a real path, with a gap either side of
    each node so the arrow points AT the step rather than through it."""
    cx, cy, r = 320, 262, 178
    n = len(LOOP)
    step = 2 * math.pi / n
    gap = step * 0.30
    arcs = []
    for i in range(n):
        a0 = -math.pi / 2 + i * step + gap
        a1 = -math.pi / 2 + (i + 1) * step - gap
        x0, y0 = cx + r * math.cos(a0), cy + r * math.sin(a0)
        x1, y1 = cx + r * math.cos(a1), cy + r * math.sin(a1)
        arcs.append("<path d='M%.1f %.1f A%d %d 0 0 1 %.1f %.1f' marker-end='url(#ah)'/>"
                    % (x0, y0, r, r, x1, y1))
    ring = ("<svg class=ring viewBox='0 0 640 520' width=640 height=520 fill=none "
            "stroke='var(--r-accent)' stroke-width=5 stroke-linecap=round>"
            "<defs><marker id=ah viewBox='0 0 10 10' refX=8 refY=5 markerWidth=2.7 "
            "markerHeight=2.7 orient=auto-start-reverse>"
            "<path d='M0 0L10 5L0 10z' fill='var(--r-accent)' stroke=none/></marker></defs>"
            + "".join(arcs) + "</svg>")
    nodes = []
    for i, (cap, ico) in enumerate(LOOP):
        a = -math.pi / 2 + i * step
        x, y = cx + r * math.cos(a), cy + r * math.sin(a)
        nodes.append('<div class=node style="left:{x}px;top:{y}px">'
                     '<div class="dot h-hand h-round">{k}</div><div class="cap h-tilt">{c}</div></div>'
                     .format(x=round(x), y=round(y), k=icon(ico, 22), c=cap))
    return ('<div class="t"><div class=lr>' + ring + "".join(nodes) +
            '<div class=eye>Evaluating production AI</div></div></div>')


PANELS = [
    {"tpl": tpl_ghostbar, "orig": "INT-027", "name": "ghost-bar", "intent": "B1 · magnitude",
     "device": "The ghost bar. A projected value is drawn as a dashed outline at low opacity with the "
               "solid actual seated at its base, so certainty and forecast are separated by RENDERING "
               "rather than by a legend. The value sits above every bar, which deletes the axis-reading "
               "tax entirely.",
     "hand": "Nothing wobbles. Every mark here is the insight layer — bars and values ARE the argument, "
             "and §17a is explicit that the irregularity reading as human on an outline reads as sloppy "
             "on a data mark. Loose mode correctly does almost nothing to this template."},
    {"tpl": tpl_bubbles, "orig": "INT-003", "name": "bubble-cards", "intent": "A5 · categorization",
     "device": "The felt line in the bubble. Each category carries two labels: a typeset NAME on the "
               "card, and above it in the voice face the sentence the audience would actually say. The "
               "card defines, the bubble is remembered. Difference lives in one channel only — bubble "
               "fills vary, cards stay identical — so the set reads as parallel, not ranked.",
     "hand": "Card outlines displace and each bubble takes its own tilt. This is the described layer, "
             "so it carries the most hand of any template here."},
    {"tpl": tpl_ranked, "orig": "INT-029", "name": "ranked-bars", "intent": "B3 · distribution",
     "device": "The table that is secretly a chart. Rank numerals are drawn in the voice face inside an "
               "otherwise typeset table — one hand-made element is enough to break the spreadsheet "
               "feeling. Reads as a list, compares as a chart.",
     "hand": "Only the rank circles displace. Bars and values stay exact. This template is the clearest "
             "demonstration of the split: one hand-made element in an otherwise machine frame."},
    {"tpl": tpl_credibility, "orig": "INT-007", "name": "credibility-stack",
     "intent": "P1 · borrowed authority (PROPOSED)",
     "device": "The credibility stack. Verbatim quotes as native cards, each with a face, a name, and a "
               "title that does the arguing. No paraphrase, no commentary. The claim is carried entirely "
               "by who is saying it and how many agree — and the stack ends on the shortest, bluntest "
               "line, because length decreasing reads as confidence increasing.",
     "hand": "Card outlines and avatar discs displace; the quoted words never do. Distorting someone "
             "else's sentence is the visual form of misquoting them."},
    {"tpl": tpl_failrail, "orig": "INT-010", "name": "failure-rail", "intent": "C2 · process",
     "device": "The failure rail. The happy path runs as a spine of neutral boxes; each failure mode "
               "hangs off it to the right in the voice face. Two columns: what should happen, what goes "
               "wrong at that exact step. A process diagram that argues about risk instead of describing "
               "flow. Colour is spent once, on the consequence box.",
     "hand": "Step boxes displace and the failure notes tilt — the failures are commentary, which is "
             "where the human voice belongs. The terminal alarm box stays legible."},
    {"tpl": tpl_loopring, "orig": "INT-013", "name": "loop-ring", "intent": "C2 · process",
     "device": "Title in the eye of the loop. The process name sits dead centre at display weight with "
               "the steps orbiting it. A linear list of the same six steps would not have said 'this "
               "never ends'; the ring says it structurally.",
     "hand": "The step discs displace and the captions tilt individually, which is what stops six evenly "
             "spaced nodes reading as a slide template."},
]

MODES = {
    "reg": [("reg-keel", "KEEL — yours"), ("reg-lennys", "theirs")],
    "acc": [("m-pink", "pink"), ("m-peri", "periwinkle"), ("m-butter", "butter"), ("m-coral", "coral")],
    "sur": [("m-light", "light"), ("m-dark", "dark")],
    "hnd": [("m-loose", "loose"), ("m-tidy", "tidy")],
}
DEFAULT_A = "reg-keel m-pink m-light m-loose"
DEFAULT_B = "reg-keel m-peri m-dark m-tidy"


def picker(pane):
    out = []
    for key, opts in MODES.items():
        out.append('<div class=grp><span class=glab>%s</span>' % key)
        for cls, lab in opts:
            out.append('<button class=opt data-pane="%s" data-axis="%s" data-cls="%s">%s</button>'
                       % (pane, key, cls, lab))
        out.append('</div>')
    return "".join(out)


def main():
    fonts_css, got = embed_fonts()
    reg_css = "\n".join(open(os.path.join(REG, f)).read()
                        for f in ("lennys.css", "keel.css", "modes.css"))
    today = datetime.date.today().isoformat()

    body = []
    for p in PANELS:
        markup = p["tpl"]()
        img = thumb(p["orig"])
        orig = ('<img src="%s" alt="">' % img) if img else '<div class=missing>not in staging</div>'
        body.append("""
<section class=panel>
  <div class=phead><h3>{name}</h3><span class=code>{intent}</span>
    <span class=src>original: {oid}</span></div>
  <p class=device>{device}</p>
  <p class=handnote><b>hand:</b> {hand}</p>
  <div class=three>
    <figure><figcaption>the original</figcaption><div class=shot>{orig}</div></figure>
    <figure><figcaption>option A</figcaption><div class="stage pane-a {da}">{m}</div></figure>
    <figure><figcaption>option B</figcaption><div class="stage pane-b {db}">{m}</div></figure>
  </div>
</section>""".format(name=p["name"], intent=p["intent"], oid=p["orig"], device=p["device"],
                     hand=p["hand"], orig=orig, m=markup, da=DEFAULT_A, db=DEFAULT_B))

    doc = """<!doctype html><html lang=en><head><meta charset=utf-8>
<meta name=viewport content="width=device-width,initial-scale=1">
<title>Register + mode matrix</title><style>
{fonts}
{reg}
{tpl}
*{{box-sizing:border-box}}
body{{margin:0;background:#292826;color:#EFE9DE;
  font:15px/1.55 ui-sans-serif,-apple-system,"Helvetica Neue",Arial,sans-serif}}
.wrap{{max-width:1660px;margin:0 auto;padding:32px 26px 90px}}
h1{{font-size:27px;margin:0 0 6px;letter-spacing:-.01em}}
.lede{{color:#A29A8C;max-width:78ch;margin:0 0 16px}}
.lede b{{color:#F6E3A2;font-weight:600}}
.bar{{position:sticky;top:0;z-index:30;background:#1F1E1D;border:1px solid #3D3B37;
  border-radius:11px;padding:13px 16px;margin:0 0 26px;display:flex;gap:26px;flex-wrap:wrap}}
.pane{{flex:1;min-width:330px}}
.ptitle{{font-size:11px;letter-spacing:.13em;text-transform:uppercase;color:#F6E3A2;margin-bottom:9px}}
.grp{{display:inline-flex;align-items:center;gap:4px;margin:0 12px 6px 0}}
.glab{{font-size:10px;letter-spacing:.1em;text-transform:uppercase;color:#6B665D;margin-right:3px}}
.opt{{background:none;border:1px solid #4A4741;color:#BDB5A7;border-radius:5px;
  padding:3px 8px;font-size:11.5px;cursor:pointer}}
.opt:hover{{border-color:#8F887C}}
.opt.on{{background:#F6E3A2;border-color:#F6E3A2;color:#292826;font-weight:600}}
.note{{background:#1F1E1D;border:1px solid #3D3B37;border-radius:10px;padding:14px 16px;
  margin:0 0 30px;color:#BDB5A7;font-size:13.5px;max-width:104ch}}
.note b{{color:#F6BCD2}}
.panel{{margin:0 0 48px;padding-top:24px;border-top:1px solid #3D3B37}}
.phead{{display:flex;align-items:baseline;gap:14px;flex-wrap:wrap;margin-bottom:8px}}
.phead h3{{font-size:17px;margin:0;font-family:ui-monospace,Menlo,monospace;color:#F6E3A2}}
.code{{font-size:12px;color:#8F887C;letter-spacing:.06em}}
.src{{font-size:12px;color:#5F5A52;margin-left:auto;font-family:ui-monospace,Menlo,monospace}}
.device{{color:#BDB5A7;font-size:13.5px;max-width:108ch;margin:0 0 8px}}
.handnote{{color:#8F887C;font-size:12.5px;max-width:108ch;margin:0 0 18px}}
.handnote b{{color:#F6BCD2}}
.three{{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;align-items:start}}
figure{{margin:0;min-width:0}}
figcaption{{font-size:11.5px;letter-spacing:.1em;text-transform:uppercase;color:#8F887C;margin-bottom:9px}}
.shot,.stage{{background:#161514;border:1px solid #3A3833;border-radius:10px;overflow:hidden}}
.shot{{display:flex;align-items:center;justify-content:center;min-height:200px}}
.shot img{{width:100%;height:auto;display:block}}
.stage{{--s:.795;width:calc(640px * var(--s));height:calc(520px * var(--s))}}
.stage .t{{transform:scale(var(--s));transform-origin:top left}}
.missing{{color:#6B665D;font-size:12px;padding:40px}}
.foot2{{margin-top:38px;padding-top:16px;border-top:1px solid #3D3B37;color:#6B665D;
  font-size:12px;max-width:104ch}}
@media(max-width:1240px){{.three{{grid-template-columns:1fr}}}}
</style></head><body>{svg}<div class=wrap>
<h1>Register + mode matrix</h1>
<p class=lede>Every graphic below is the <b>same markup</b> three times. Column 1 is the original scrape.
Columns 2 and 3 are one template rendered through two independently chosen mode combinations, because a
pipeline that hands back one option has already made the editorial choice for you. <b>Change either
pane's modes and every graphic on the page updates at once.</b></p>
<div class=bar>
  <div class=pane><div class=ptitle>option A</div>{pa}</div>
  <div class=pane><div class=ptitle>option B</div>{pb}</div>
</div>
<div class=note><b>The hand is a signal, not a style (&sect;17a)</b> &mdash; so loose mode is deliberately
uneven in what it touches. It displaces <i>containers, bubbles, rules and circles</i>, and never a bar, a
value, a numeral or a quoted sentence. &sect;14's role contract keeps the insight layer exact, and &sect;17a
names the asymmetry outright: the irregularity that reads as human on an outline reads as sloppy on a data
mark. Watch <code>ghost-bar</code> barely change and <code>bubble-cards</code> change a lot. That gap is
the rule working, not the effect failing.<br><br>
<b>Still a seam test, not an adoption.</b> Under &sect;17c none of these devices has crossed into your
register. One source in, one device out with the colours changed is what that rule calls imitation with a
paint job. Fusion needs a second source.<br><br>
<b>Limits.</b> Column 2 substitutes stand-in faces &mdash; their type is baked into rasters and their site
CSS describes a different register entirely. Fonts embedded: {got}.</div>
{body}
<p class=foot2>Generated {today} by scripts/register_compare.py from registers/{{lennys,keel,modes}}.css.
Templates still live in the script: promoting them to templates/ would be crossing them into the register,
which &sect;17c says they have not earned.</p>
</div><script>
var DEF={{a:"{da}".split(" "),b:"{db}".split(" ")}};
function apply(pane){{
  var cls=DEF[pane], sel=document.querySelectorAll('.pane-'+pane);
  sel.forEach(function(el){{ el.className='stage pane-'+pane+' '+cls.join(' '); }});
  document.querySelectorAll('.opt[data-pane="'+pane+'"]').forEach(function(b){{
    b.classList.toggle('on', cls.indexOf(b.dataset.cls)>-1); }});
}}
document.querySelectorAll('.opt').forEach(function(b){{
  b.addEventListener('click',function(){{
    var pane=b.dataset.pane, axis=b.dataset.axis, cls=b.dataset.cls;
    var all=Array.prototype.map.call(
      document.querySelectorAll('.opt[data-pane="'+pane+'"][data-axis="'+axis+'"]'),
      function(x){{return x.dataset.cls}});
    DEF[pane]=DEF[pane].filter(function(c){{return all.indexOf(c)<0}});
    DEF[pane].push(cls); apply(pane);
  }});
}});
apply('a'); apply('b');
</script></body></html>""".format(fonts=fonts_css, reg=reg_css, tpl=TPL_CSS, svg=SVG_FILTER,
                                  pa=picker("a"), pb=picker("b"), body="\n".join(body),
                                  today=today, got=", ".join(got) or "none", da=DEFAULT_A, db=DEFAULT_B)

    open(OUT, "w").write(doc)
    os.makedirs(os.path.dirname(DUMP), exist_ok=True)
    open(DUMP, "w").write(doc)
    print("panels: %d   modes: %d combos   size: %.0f KB"
          % (len(PANELS), 2 * 4 * 2 * 2, len(doc.encode()) / 1024))
    print("wrote:", OUT)


if __name__ == "__main__":
    main()
