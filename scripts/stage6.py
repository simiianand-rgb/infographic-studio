#!/usr/bin/env python3
"""STAGE 6 — the Visual Engine orchestrator.

The one break in the wheel. The Essay Engine arms a Visual Ledger across Stages
0-5 and the producers exist downstream, but nothing read the ledger and emitted
a plan. This does that.

    CONSUME ledger -> beat-scan the locked draft -> reconcile -> VISUAL PLAN
    -> (Simi ratifies) -> dispatch -> gate -> manifest

WHAT THIS DOES AND DOES NOT DECIDE. It never asks a model for a fact a script
can know, and it never pretends to know a thing only Simi can decide. So:

  MECHANICAL, decided here — where the beats are, which ledger candidates still
  appear in the locked draft, which intent each candidate serves, which surface
  and therefore which producer, which template, and TWO mode options per visual.

  JUDGMENT, surfaced not decided — the strip test (cut it; if the point survives
  it was decoration). The script flags candidates and states the test; a human
  answers it. A script that silently drops a visual is worse than one that asks.

Run:
    python3 scripts/stage6.py <draft.md> [--ledger x.json] [--plan-only]
    python3 scripts/stage6.py <draft.md> --dispatch     # after ratification
"""
import argparse, datetime, json, os, re, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
STUDIO = os.path.dirname(HERE)
OS_ROOT = os.path.abspath(os.path.join(STUDIO, "..", ".."))
PLANS = os.path.join(STUDIO, "plans")

# §16 surface -> producer is NOT a taste call. producer = f(text_bearing):
# anything carrying text or numbers is Producer B, because image-gen cannot be
# trusted with a glyph. visuals.md §10.
INTENTS = {
    "hero":        {"intent": "D2", "text_bearing": "TITLE-ONLY", "surface": "S2"},
    "illustration": {"intent": "D1", "text_bearing": "NONE",      "surface": "S1"},
    "artifact":    {"intent": "D6", "text_bearing": "LABELS",     "surface": "S1"},
    "framework":   {"intent": "C2", "text_bearing": "FULL-COPY",  "surface": "S1"},
    "data-viz":    {"intent": "B3", "text_bearing": "DATA",       "surface": "S1"},
    "quote-card":  {"intent": "D4", "text_bearing": "FULL-COPY",  "surface": "S3"},
    "unit-grid":   {"intent": "B1", "text_bearing": "DATA",       "surface": "S1"},
    "interrupt":   {"intent": "D7", "text_bearing": "NONE",       "surface": "S1"},
}
# DEFECT D1 (logged 2026-08-25, NEXT.md): none of these five template names exists in
# templates/. Because every value is a non-empty string, the HOLD branch in dispatch()
# never fires and the run reports clean against templates nobody built.
TEMPLATE = {
    "data-viz": "ranked-protagonist | ghost-bar", "unit-grid": "ghost-bar",
    "framework": "failure-rail | loop-ring", "quote-card": "quote-a-struck",
    "artifact": "anatomy-specimen", "hero": None, "illustration": None, "interrupt": None,
}
# Two options, never one (Simi's standing rule, 2026-08-20). The pair is chosen
# to be a REAL choice rather than two shades of the same answer, so where §16
# allows it the two options differ by REGISTER, not only by mode.
#
# The register is NOT hardcoded. §16: the surface names the register, and the
# tie-breaker is the artifact's job — if it must be TRUSTED, DATUM; if it must
# be LIKED, KEEL. DATUM went global 2026-08-20 and is legal on any venture;
# KEEL stays Simi-only. Blending is banned in both directions.
MODE_PAIRS = {
    # inline figure inside her own essay: warmth is fine, but a data figure
    # whose job is to be believed has a legitimate DATUM answer
    "S1": ("reg-keel m-pink m-light m-loose", "reg-datum m-light m-tidy"),
    "S2": ("reg-keel m-pink m-light m-loose", "reg-keel m-butter m-dark m-loose"),
    "S3": ("reg-keel m-peri m-dark m-tidy",   "reg-keel m-pink m-light m-loose"),
    "S4": ("reg-datum m-dark m-tidy",         "reg-keel m-peri m-dark m-tidy"),
}
# Which of the pair leads is a JOB question, not a taste one.
REGISTER_HINT = {
    "data-viz":  "job is to be TRUSTED -> DATUM leads (§16 tie-breaker)",
    "unit-grid": "job is to be TRUSTED -> DATUM leads",
    "framework": "either; DATUM if it is evidence, KEEL if it is a story device",
    "quote-card": "job is to be LIKED -> KEEL leads",
    "hero":      "job is to be LIKED -> KEEL leads",
    "illustration": "KEEL (image-gen, her illustrative register)",
    "artifact":  "either",
    "interrupt": "KEEL",
}


def producer(text_bearing):
    return "A" if text_bearing == "NONE" else "B"


# ---------------------------------------------------------------- beat scan
def beat_scan(md):
    """Split the locked draft into beats and find, mechanically, what each beat
    could carry. Detection is deliberately conservative: a missed candidate is
    recoverable, an invented one wastes a render and erodes trust in the plan."""
    lines = md.split("\n")
    beats, cur = [], {"heading": "(opening)", "line": 1, "text": []}
    for i, ln in enumerate(lines, 1):
        if re.match(r"^#{2,3}\s+", ln):
            beats.append(cur)
            cur = {"heading": re.sub(r"^#+\s+", "", ln).strip(), "line": i, "text": []}
        else:
            cur["text"].append(ln)
    beats.append(cur)

    for b in beats:
        t = "\n".join(b["text"])
        b["words"] = len(t.split())
        b["signals"] = []
        # A number is only SHOWABLE if it carries a unit or a magnitude word.
        # The first version matched any 3+ digit run and proposed three data-viz
        # off the years 2035, 2011 and a "23,". A plan full of invented
        # candidates is worse than a thin one: it teaches Simi to skim the plan.
        stats = [m.group(0) for m in re.finditer(
            r"(?<![\w.])("
            r"\$[\d,]+(?:\.\d+)?\s?(?:[KMB]|million|billion|trillion)?"      # money
            r"|\d[\d,]*(?:\.\d+)?\s?%"                                        # percent
            r"|\d[\d,]*(?:\.\d+)?\s?(?:x|times)\b"                           # multiples
            r"|\d[\d,]*(?:\.\d+)?\s?(?:million|billion|trillion|thousand|percent|people|hours|minutes|days|weeks|years)\b"
            r"|\d{1,3}(?:,\d{3})+"                                             # comma-grouped, e.g. 429,608
            r")(?![\w%])", t)]
        # a bare year is not a statistic
        stats = [x for x in stats if not re.fullmatch(r"(19|20)\d{2}", x.strip().rstrip(","))]
        if stats:
            b["signals"].append({"kind": "data-viz", "evidence": stats[:4],
                                 "sourced": bool(re.search(r"\]\(https?://", t))})
        q = re.findall(r"^>\s?(.+)$", t, re.M)
        if q:
            b["signals"].append({"kind": "quote-card", "evidence": [q[0][:90]]})
        # a coined handle: Title Case in quotes, or bolded multiword term
        handles = re.findall(r"\*\*([A-Z][^*]{6,44})\*\*", t) + re.findall(r"[“\"]([A-Z][^”\"]{6,44})[”\"]", t)
        if handles:
            b["signals"].append({"kind": "framework", "evidence": handles[:3]})
    return [b for b in beats if b["words"] > 0 or b["heading"] != "(opening)"]


def reconcile(ledger, beats, md):
    """A ledger candidate only survives if the thing it was armed by is still in
    the LOCKED draft. Stages 0-5 arm optimistically; drafts get cut."""
    low = md.lower()
    out = []
    for c in ledger.get("candidates", []):
        anchor = (c.get("anchor") or "").lower()
        present = (anchor in low) if anchor else None
        out.append({**c, "still_in_draft": present})
    return out


def place(kind, beats, anchor=None):
    """Place by ANCHOR first — the beat that actually contains the text the
    candidate was armed by. Only fall back to a kind match, which is a guess."""
    if anchor:
        a = anchor.lower()
        for b in beats:
            if a in b["heading"].lower() or a in "\n".join(b["text"]).lower():
                return b["heading"]
    for b in beats:
        if any(s["kind"] == kind for s in b["signals"]):
            return b["heading"]
    return None


def build_plan(draft_path, ledger):
    md = open(draft_path).read()
    beats = beat_scan(md)
    kept = reconcile(ledger, beats, md)

    rows, n = [], 0
    def add(kind, concept, location, origin, evidence=None, note=None):
        nonlocal n
        n += 1
        spec = INTENTS[kind]
        prod = producer(spec["text_bearing"])
        if prod == "A":
            # Producer A takes a PROMPT, not a stylesheet. Its two options are
            # the two written register blocks from visuals.md §8, not CSS classes.
            a, b = "REGISTER: BONE (black on warm bone, in-body)", "REGISTER: INK (bone-white on black)"
        else:
            a, b = MODE_PAIRS[spec["surface"]]
        rows.append({
            "id": "V%02d" % n, "kind": kind, "concept": concept, "location": location,
            "origin": origin, "intent": spec["intent"], "surface": spec["surface"],
            "text_bearing": spec["text_bearing"], "producer": prod,
            "option_kind": "prompt-register" if prod == "A" else "css-mode",
            "template": TEMPLATE[kind], "option_a": a, "option_b": b,
            "register_hint": REGISTER_HINT.get(kind),
            "evidence": evidence or [], "note": note,
            "strip_test": "Cut it. If the point survives unchanged it was decoration and it is cut.",
            "status": "PROPOSED",
        })

    # 1. ledger candidates that survived the draft
    for c in kept:
        if c["still_in_draft"] is False:
            continue
        add(c["kind"], c.get("concept", ""),
            c.get("location") or place(c["kind"], beats, c.get("anchor")) or "(unplaced)",
            "ledger:%s" % c.get("armed_at", "?"),
            note=None if c["still_in_draft"] else "anchor not checkable — no anchor recorded")

    # 2. beats the ledger missed. Stage 6 reconciles, it does not only obey.
    armed = {c["kind"] for c in kept}
    for b in beats:
        for s in b["signals"]:
            if s["kind"] in armed:
                continue
            if s["kind"] == "data-viz" and not s.get("sourced"):
                add("data-viz", "unsourced number in this beat", b["heading"], "beat-scan",
                    s["evidence"], "BLOCKED: Stage 2 requires the source link before this can render.")
            else:
                add(s["kind"], "surfaced by beat-scan", b["heading"], "beat-scan", s["evidence"])

    dropped = [c for c in kept if c["still_in_draft"] is False]
    return {
        "draft": os.path.relpath(draft_path, OS_ROOT),
        "generated": datetime.date.today().isoformat(),
        "beats": [{"heading": b["heading"], "line": b["line"], "words": b["words"],
                   "signals": [s["kind"] for s in b["signals"]]} for b in beats],
        "plan": rows,
        "dropped_from_ledger": dropped,
        "ratified": False,
        "rules": [
            "Visuals ship LAST, on locked writing. No mid-draft placeholders.",
            "producer = f(text_bearing): anything carrying text or numbers is Producer B.",
            "Two mode options per visual, never one — the editorial choice stays Simi's.",
            "The strip test is a judgment call and is surfaced, never auto-applied.",
            "Nothing renders until ratified:true.",
        ],
    }


def render_plan(plan):
    print("VISUAL PLAN   %s" % plan["draft"])
    print("  %d beats scanned · %d visuals proposed · %d ledger candidates dropped (not in locked draft)"
          % (len(plan["beats"]), len(plan["plan"]), len(plan["dropped_from_ledger"])))
    print()
    print("%-4s %-12s %-5s %-4s %-3s %-34s %s" %
          ("id", "kind", "intent", "surf", "prd", "location", "origin"))
    for r in plan["plan"]:
        print("%-4s %-12s %-5s %-4s %-3s %-34s %s" %
              (r["id"], r["kind"], r["intent"], r["surface"], r["producer"],
               r["location"][:34], r["origin"]))
        print("       A: %-32s  B: %s" % (r["option_a"], r["option_b"]))
        if r.get("register_hint"):
            print("       %s" % r["register_hint"])
        if r["note"]:
            print("       ! %s" % r["note"])
    blocked = [r for r in plan["plan"] if r["note"] and r["note"].startswith("BLOCKED")]
    print("\n  BLOCKED: %d" % len(blocked))
    print("  Each visual carries TWO mode options; nothing renders until the plan is ratified.")


def dispatch(plan, plan_path):
    if not plan.get("ratified"):
        print("REFUSING TO DISPATCH: plan is not ratified.", file=sys.stderr)
        print('Set "ratified": true in %s once Simi has approved it.'
              % os.path.relpath(plan_path, OS_ROOT), file=sys.stderr)
        return 1
    a = [r for r in plan["plan"] if r["producer"] == "A"]
    b = [r for r in plan["plan"] if r["producer"] == "B"]
    blocked = [r for r in plan["plan"] if r["note"] and r["note"].startswith("BLOCKED")]
    print("DISPATCH  producer A: %d (image-gen prompts)   producer B: %d (render+gate)   blocked: %d"
          % (len(a), len(b), len(blocked)))
    for r in b:
        if r in blocked:
            print("  skip %s — %s" % (r["id"], r["note"]))
            continue
        if not r["template"]:
            # A text-bearing visual with no template is not dispatchable. Saying
            # "template None" and moving on would look like a plan when it is a hole.
            print("  HOLD %s (%s, %s) — text-bearing so Producer B, but NO TEMPLATE EXISTS for this "
                  "kind yet. Build it or re-cut the visual to a kind that has one."
                  % (r["id"], r["kind"], r["intent"]))
            continue
        print("  %s -> template %s, two renders (%s / %s), then audit.mjs >=95 and figqc.mjs exit 0"
              % (r["id"], r["template"], r["option_a"], r["option_b"]))
    for r in a:
        print("  %s -> image-gen: REGISTER block + intent recipe %s + subject + caption recipe"
              % (r["id"], r["intent"]))
    print("\n  Renders are not executed here: each needs its filled template, which is a build step.")
    return 0


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("draft")
    ap.add_argument("--ledger", default=None)
    ap.add_argument("--dispatch", action="store_true")
    ap.add_argument("--plan-only", action="store_true")
    args = ap.parse_args()

    slug = os.path.basename(args.draft).replace(".md", "")
    os.makedirs(PLANS, exist_ok=True)
    plan_path = os.path.join(PLANS, "%s_visual-plan.json" % slug)

    if args.dispatch:
        if not os.path.exists(plan_path):
            print("no plan at %s — run without --dispatch first" % plan_path, file=sys.stderr)
            return 1
        return dispatch(json.load(open(plan_path)), plan_path)

    ledger = {"candidates": []}
    lp = args.ledger or os.path.join(PLANS, "%s_visual-ledger.json" % slug)
    if os.path.exists(lp):
        ledger = json.load(open(lp))
    else:
        print("note: no Visual Ledger at %s — running on beat-scan alone.\n"
              "      Stage 6 is DESIGNED to be starved without it: the hero depends on Stages 0, 3 "
              "and 4B converging, and a beat-scan cannot recover a metaphor that was never logged.\n"
              % os.path.relpath(lp, OS_ROOT))

    plan = build_plan(args.draft, ledger)
    with open(plan_path, "w") as f:
        json.dump(plan, f, indent=2, ensure_ascii=False)
    render_plan(plan)
    print("\n  wrote: %s" % os.path.relpath(plan_path, OS_ROOT))
    print("  ratify by setting \"ratified\": true, then: python3 scripts/stage6.py %s --dispatch"
          % args.draft)
    return 0


if __name__ == "__main__":
    sys.exit(main())
