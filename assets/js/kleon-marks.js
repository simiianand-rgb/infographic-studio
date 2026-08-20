/* kleon-marks.js — hand-drawn diagram marks for the INK register (Producer B).
   Depends on rough.js. Draws into a .tz-svg overlay, positioned against .tz-canvas.

   Why this exists: Austin Kleon's diagram TYPES (quadrant, flowchart, checklist,
   struck pair, node map) are text-bearing, so an image model must never render them
   (it invents words). They belong here, where the words are typed and only the
   STROKES are hand-drawn. See visuals.md §10.

   Every mark is deliberately wobbly (roughness >= 1.4) per the reduction/imperfection
   law in visuals.md §7. Nothing here should ever look ruler-drawn.
*/
(function (global) {
  const INK = "#f2f1ec"; // bone on near-black (INK register default)

  function ctx(canvasSel, svgSel) {
    const cv = document.querySelector(canvasSel || ".tz-canvas");
    const svg = document.querySelector(svgSel || ".tz-svg");
    const rc = rough.svg(svg);
    const box = cv.getBoundingClientRect();
    const rel = (el) => {
      const r = (typeof el === "string" ? document.querySelector(el) : el).getBoundingClientRect();
      return { x: r.left - box.left, y: r.top - box.top, w: r.width, h: r.height,
               cx: r.left - box.left + r.width / 2, cy: r.top - box.top + r.height / 2,
               r: r.right - box.left, b: r.bottom - box.top };
    };
    const put = (node) => { svg.appendChild(node); return node; };
    /* Defaults carry two rules most overlays miss:
       - strokeWidth should MATCH THE TYPE'S STEM WIDTH (Bricolage 800 @56px ≈ 10px stem).
         A mark thinner than the type it annotates reads as a foreign object sitting on top.
         Callers pass strokeWidth explicitly, scaled to the type it sits beside.
       - seed AND roughness both vary per element. Identical wobble repeated is just a
         different kind of straight line. */
    const jit = () => 1.45 + Math.random() * 0.5;
    const O = (o = {}) => Object.assign({ stroke: INK, strokeWidth: 8, roughness: jit(), bowing: 1.4 + Math.random() * 0.7, seed: 1 + Math.floor(Math.random() * 9000) }, o);

    const api = {
      rel, put, O, rc,

      /* a line with a hand-drawn arrowhead at (x2,y2) */
      arrow(x1, y1, x2, y2, o = {}) {
        const opt = O(o), head = o.head || 26;
        put(rc.line(x1, y1, x2, y2, opt));
        const a = Math.atan2(y2 - y1, x2 - x1), s = 0.42;
        put(rc.line(x2, y2, x2 - head * Math.cos(a - s), y2 - head * Math.sin(a - s), opt));
        put(rc.line(x2, y2, x2 - head * Math.cos(a + s), y2 - head * Math.sin(a + s), opt));
        return api;
      },

      /* double-headed axis */
      axis(x1, y1, x2, y2, o = {}) { api.arrow(x1, y1, x2, y2, o); api.arrow(x2, y2, x1, y1, o); return api; },

      /* ---- added 2026-08-20 for the C10 / C7 devices (visuals.md §17d) ------------------ */

      /* A smooth hand-drawn curve through points, plus the sampled path so a template can
         place markers and leaders ON the curve instead of guessing at coordinates. That is
         the whole reason this returns geometry: every annotated-curve figure that hard-codes
         its leader endpoints drifts the moment the copy or the canvas changes, and drifted
         leaders are what figqc flags as text-on-stroke.

         `arc(t)` gives the point at parameter t in [0,1] along a symmetric rise-and-fall
         between (x0,yBase) and (x1,yBase) peaking at height h. Used by the C10 device. */
      curve(pts, o = {}) {
        put(rc.curve(pts, O(Object.assign({ strokeWidth: 7 }, o))));
        return api;
      },

      /* Sample a rise-and-fall (single interior maximum). Returns {pts, at(t)} so the caller
         draws with `pts` and annotates with `at()`, guaranteeing they agree. */
      hump(x0, x1, yBase, h, steps = 22) {
        const at = (t) => ({ x: x0 + (x1 - x0) * t, y: yBase - h * Math.sin(Math.PI * t) });
        const pts = [];
        for (let i = 0; i <= steps; i++) pts.push([at(i / steps).x, at(i / steps).y]);
        return { pts, at };
      },

      /* A marker dot. FILLED means "this is the one"; HOLLOW means "this is not".
         This is a FIDELITY encoding, not a colour one (visuals.md §14), which is why the C7
         walk-away device can run fully achromatic and still carry its verdict, and why it
         survives a colour-blind reader where the source's red/green did not. */
      node(x, y, o = {}) {
        const r = o.r ?? 15;
        const opt = O(Object.assign({ strokeWidth: 5 }, o));
        if (o.filled) Object.assign(opt, { fill: o.fill || opt.stroke, fillStyle: "solid" });
        // A HOLLOW node must be genuinely empty. Callers naturally pass one options object for
        // both states (`{filled, fill:OX}`), and O() forwards `fill` straight to rough.js, which
        // then hachures the "empty" ring with faint strokes. That silently destroys the whole
        // encoding: filled-versus-hollow IS the verdict here (§14), and a half-filled ring reads
        // as a third state nobody meant. Strip it rather than making every caller remember.
        else { delete opt.fill; delete opt.fillStyle; }
        put(rc.circle(x, y, r * 2, opt));
        return api;
      },

      /* A hairline DASHED tether from a label to a point, with NO arrowhead.
         Deliberately not `leader()`: an arrowhead is an instruction ("look here") and reads as
         a claim, while a dashed tether reads as an aside. In the C10 device the two failure
         regions are asides and the peak is the claim, so the failures get `aside()` and the
         peak gets `leader()`. Losing that distinction flattens the figure into three equal
         shouts. */
      aside(from, to, o = {}) {
        const f = (from && from.x != null && from.cx == null)
          ? { cx: from.x, cy: from.y, y: from.y, b: from.y } : rel(from);
        const above = to.y < f.cy;
        const sx = o.sx ?? f.cx, sy = above ? f.y - (o.gap ?? 10) : f.b + (o.gap ?? 10);
        put(rc.line(sx, sy, to.x, to.y, O(Object.assign(
          { strokeWidth: 2.5, strokeLineDash: [9, 8], roughness: 0.9 }, o))));
        return api;
      },

      /* wobbly rectangle around an element */
      box(el, pad = 14, o = {}) {
        const r = rel(el);
        put(rc.rectangle(r.x - pad, r.y - pad, r.w + pad * 2, r.h + pad * 2, O(o)));
        return api;
      },

      /* wobbly ellipse around an element.
         OVERSHOOT: a curve must extend past cap height further than a box would, or it
         optically reads smaller than it is. padY defaults higher than padX/2 for that reason. */
      ellipse(el, padX = 34, padY = 26, o = {}) {
        const r = rel(el);
        put(rc.ellipse(r.cx, r.cy, r.w + padX * 2, r.h + padY * 2, O(o)));
        return api;
      },

      /* NOTE on highlights: do NOT draw filled highlighter blocks here. .tz-svg sits at
         z-index 5, ABOVE .tz-layer (z-index 2), so any SVG fill would cover the words.
         Use the CSS class .tz-hi / .tz-hi--pink / .tz-hi--butter instead — it paints behind
         the text, and tactile.css already flips the text to ink on dark grounds so the
         contrast stays legal. SVG here is for marks that belong ON TOP: circles, strikes,
         arrows, boxes, underlines. */

      /* big hand-drawn X struck through an element (Kleon's negation device) */
      strike(el, o = {}) {
        const r = rel(el), pad = o.pad ?? 18, opt = O(Object.assign({ strokeWidth: 7 }, o));
        put(rc.line(r.x - pad, r.y - pad, r.r + pad, r.b + pad, opt));
        put(rc.line(r.r + pad, r.y - pad, r.x - pad, r.b + pad, opt));
        return api;
      },

      /* empty checkbox square, vertically centred on an element */
      checkbox(el, size = 40, gap = 34, o = {}) {
        const r = rel(el);
        put(rc.rectangle(r.x - gap - size, r.cy - size / 2, size, size, O(Object.assign({ strokeWidth: 4 }, o))));
        return api;
      },

      /* loose underline under an element */
      underline(el, o = {}) {
        const r = rel(el), dy = o.dy ?? 12;
        put(rc.line(r.x - 4, r.b + dy, r.r + 4, r.b + dy + 4, O(o)));
        return api;
      },

      /* ---- K39 · THE VENN, WITH THE EMPTY LENS ----------------------------------------
         Source: Austin Kleon, `9.27.54` (device K39 in the Kleon shelf). Two rules are baked in
         here rather than written down, because both were being broken by hand:

         1. THE LENS STAYS EMPTY. Text inside the overlap is the crowding `figqc` flags as
            text-over-text, and it is why hand-built venns end up with cramped labels. The lens
            is the smallest region on the canvas and it is the one everyone writes in.
         2. THE OVERLAP IS NAMED FROM OUTSIDE, by a leader arrow. That frees the caption to be
            as long as it needs, and it lets the caption HEDGE — which is the move that makes
            the device argue instead of classify.

         This call positions the two labels itself, from the same geometry it draws with, so a
         label can never drift into the lens as the copy changes. It also publishes the lens box
         to `data-lens-box` on the canvas, which is what `audit.mjs` reads to enforce rule 1.
         Declare `data-lens="empty"` on the canvas to turn that check on. */
      venn(container, o = {}) {
        const c = rel(container);
        const r = o.r ?? Math.min(c.h, c.w * 0.46) / 2;
        const overlap = o.overlap ?? r * 0.62;       // width of the lens
        const d = 2 * r - overlap;                   // distance between centres
        const cx1 = c.cx - d / 2, cx2 = c.cx + d / 2, cy = c.cy;
        // exact for two equal circles: the lens spans [cx2-r, cx1+r] and is 2*hy tall
        const hy = Math.sqrt(Math.max(r * r - (d / 2) * (d / 2), 0));
        const lens = { x: cx2 - r, y: cy - hy, w: overlap, h: hy * 2, cx: c.cx, cy };

        const opt = Object.assign({ strokeWidth: 6 }, o.circle || {});
        put(rc.circle(cx1, cy, r * 2, O(opt)));
        put(rc.circle(cx2, cy, r * 2, O(opt)));

        // Each label is centred in its own LUNE — the crescent outside the lens — never in the
        // circle's centre, which would sit half inside the overlap.
        const W = o.labelW ?? d * 0.76;
        [[o.labels?.[0], cx1 - r + d / 2], [o.labels?.[1], cx2 + r - d / 2]].forEach(([sel, mid]) => {
          if (!sel) return;
          const el = typeof sel === "string" ? document.querySelector(sel) : sel;
          if (!el) return;
          el.style.position = "absolute";
          el.style.width = W + "px";
          el.style.left = (mid - c.x - W / 2) + "px";
          el.style.top = "0px";                       // set, measure, then centre
          el.style.top = (cy - c.y - el.getBoundingClientRect().height / 2) + "px";
        });

        cv.dataset.lensBox = [lens.x, lens.y, lens.w, lens.h].map(n => Math.round(n)).join(",");
        api.lens = lens;
        return api;
      },

      /* curved leader from an element (or a point) to a point, with a hand arrowhead.
         Used to name a region from OUTSIDE it. The bow is what separates a leader from a
         connector: a straight line between two labels reads as a relationship, a curve
         reads as "this word refers to that place". */
      leader(from, to, o = {}) {
        const f = (from && from.x != null && from.cx == null) ? { cx: from.x, cy: from.y, y: from.y, b: from.y } : rel(from);
        const above = to.y < f.cy;
        const sx = o.sx ?? f.cx, sy = above ? f.y - (o.gap ?? 12) : f.b + (o.gap ?? 12);
        const mx = (sx + to.x) / 2, my = (sy + to.y) / 2;
        const dx = to.x - sx, dy = to.y - sy, len = Math.hypot(dx, dy) || 1;
        const bow = o.bow ?? 54;                      // perpendicular offset of the control point
        const cxp = mx + (-dy / len) * bow, cyp = my + (dx / len) * bow;
        const opt = O(Object.assign({ strokeWidth: 5 }, o));
        put(rc.curve([[sx, sy], [cxp, cyp], [to.x, to.y]], opt));
        const a = Math.atan2(to.y - cyp, to.x - cxp), head = o.head ?? 24, s = 0.42;
        put(rc.line(to.x, to.y, to.x - head * Math.cos(a - s), to.y - head * Math.sin(a - s), opt));
        put(rc.line(to.x, to.y, to.x - head * Math.cos(a + s), to.y - head * Math.sin(a + s), opt));
        return api;
      },

      /* straight-ish connector between the right edge of A and the left edge of B */
      connect(a, b, o = {}) {
        const A = rel(a), B = rel(b);
        return api.arrow(A.r + 6, A.cy, B.x - 12, B.cy, Object.assign({ strokeWidth: 3.5, head: 20 }, o));
      },
    };
    return api;
  }

  global.kleonMarks = ctx;
})(window);
