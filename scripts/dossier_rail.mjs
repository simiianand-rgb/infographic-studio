/* dossier_rail.mjs — the REUSABLE reveal-rail frame generator.
   Usage: node scripts/dossier_rail.mjs <config.json>

   WHAT IT MAKES. A numbered run of PNGs, one per frame, plus three manifests:
   frames.json (what each frame IS), edl.json (how long each one HOLDS) and
   cuts.csv (the same timing as seconds and timecode, for a human or any NLE).
   The frame size follows cfg.aspect: "16:9" gives 1920x1080 and is the default
   because this rail was decoded from a YouTube execution; "9:16" gives
   1080x1920 for the Reel cut. Run scripts/rail.sh to get a single drop-in .mp4
   out the far end, which is the editor-agnostic artifact: CapCut, Edits,
   Premiere and Resolve all take it identically.
   Four frame kinds:
     establish  every card on screen, every card withheld. The open.
     travel     intermediate camera positions between two cards, so the move
                reads as a push rather than a jump. TRAVEL_FRAMES per move.
     card       arrived on card K. K revealed, 1..K-1 still revealed behind it.
     swap       a full-frame teaching card: instruction in the hand, quoted
                line in the serif. Optional, per item.

   WHY REDACTION, NOT BLUR. Gaussian blur on small type survives neither the
   6-across grid nor Instagram's compression: it turns to grey mush and reads as
   a rendering fault, not a withheld fact. A redaction bar stays crisp at any
   size, keeps the word count and sentence shape legible, and says WITHHELD
   instead of OUT OF FOCUS. It is also already in Simi's own moodboard twice
   (the blank card held over a face; the blank sheet in the typewriter).
   mode:"blur" is kept so the two can be compared on the same content.

   WHAT THE NATALIE DAWSON TEARDOWN ADDED (2026-12-07, grid layout ruled by
   Simi over radial). Three moves lifted from a 5.4M-view execution of the same
   mechanic, measured frame by frame rather than guessed:
     - travel frames. Her push into a point runs ~4s of continuous movement
       with no bounce, and that is most of why hers reads as filmed and a
       straight cut reads as assembled.
     - the swap card. Her map is the skeleton; the teaching happens on a
       separate near-empty card, instruction above in a hand, quote below in a
       high-contrast serif, and she never crosses the two voices.
     - the tail grey. On her last card the final two words drop to pale grey:
       two weights of attention in one phrase, no highlighter, no box. Mark it
       with "~" in the item text.
   What was deliberately NOT taken: her cream ground (one hue from KEEL, and
   therefore one hue from her), the engraved brain hub, the radial spokes
   (they collapse past about eight items), and visiting the map 23 times with
   no progress signal in between.

   THE REGISTER is "Analog Executive Glamour", Simi's own name for the board at
   Eden > moodboard, b-roll ideas, text styles. The palette is not invented: the
   hexes are lifted from the labeled colour-archive poster ON that board
   (SCEPTRE RED #490B0C, TRANSPARENT YELLOW #F3E5C2, JAVA BROWN #1D120E,
   POTTING SOIL #462E24, the board's "CERULEAN" #A48CD4). The folder tab comes
   from that poster's tab logic, the large card number from the "Made in 1979"
   poster's large-number hierarchy, the mono spec line from the VHS technical
   specimen. See registers/NOTE-ANALOG-EXECUTIVE-GLAMOUR.md before changing any
   of it, and §4 there for the open question about whether this is a register.
*/
import puppeteer from "puppeteer";
import { promises as fs } from "fs";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO = path.resolve(__dirname, "..");
const FONTS = path.join(STUDIO, "assets", "fonts");

const TRAVEL_DEFAULT = 3;

/* COLUMNS. Simi's ruling of six per row was made about the VERTICAL frame, and
   its reason was frame-shaped: "if its 26 then it would need to be 6 on each
   row cuz itll be too long as one long one". So six is law in 9:16 and is not
   touched. In 16:9 that same six stacks 26 items into five rows, which is a
   portrait-shaped block sitting inside a landscape frame: the camera has to
   scale the whole grid down to about a third to fit it, and the spec line
   stops being readable at any point in the video.

   So landscape derives its own count from the one thing that matters, which is
   making the grid the same SHAPE as the stage. Solving (cols*cw)/(rows*ch) for
   the stage aspect, with rows = n/cols, gives cols = sqrt(n * ch * aspect / cw).
   Anything up to a single row stays a single row, because a row of five reads
   as files on a shelf and 4+1 reads as a mistake. `perRow` in the config always
   wins over both. */
const autoCols = (n, g) => {
  if (n <= 6) return n;
  const stageAspect = g.W / (g.H - g.chrome - 230);   // 230 ~= the header band
  return Math.max(3, Math.min(12, Math.round(Math.sqrt(n * g.card * stageAspect / 300))));
};

/* GEOMETRY BY ASPECT. The default is 16:9 — this rail was decoded from a
   YouTube execution and that is the surface it was built for (S4). 9:16 is
   kept because the same frames feed a Reel, and nothing above this line
   knows which one is running.

   What actually differs between the two is NOT the cards. The grid lives in
   its own coordinate space and the camera scales it to fit, so card size,
   gaps and type stay identical and the register survives the rotation. What
   differs is the chrome: a landscape frame has vertical to spare nowhere and
   horizontal to spare everywhere, so the header shrinks, the headline runs
   wider before it wraps, and the swap card's margins open up so a quote set
   at display size still breaks into readable lines instead of one long rule
   of text.

   `fill` is the share of the stage one card takes when the camera arrives,
   and the two values differ because the LIMITING DIMENSION differs. Portrait
   is width-limited: a row of six cards is wider than the stage, so raising
   fill crops the neighbours into unreadable slabs. Landscape is height-limited
   with only one card's height to fill, so the same number barely pushes at all
   and the arrival stops reading as an arrival.

   The real constraint is not either number. It is that THREE OR SO NEIGHBOURS
   STAY VISIBLE at the arrival, because that is the "more is coming" signal and
   it is the whole mechanic. Change fill, then look at a card frame and count
   them. */
const GEOM = {
  "16:9": { W: 1920, H: 1080, fill: 0.86,
            headPad: "48px 84px 0", kicker: 19, h1: 56, h1ch: 31, ruleTop: 22,
            chrome: 112, side: 84, footBottom: 34, footSize: 18, barBottom: 78, card: 452,
            swapPad: 300, swapGap: 58, swapIns: 38, swapQuote: 64 },
  "9:16": { W: 1080, H: 1920, fill: 0.46,
            headPad: "92px 76px 0", kicker: 22, h1: 76, h1ch: 15, ruleTop: 34,
            chrome: 170, side: 76, footBottom: 52, footSize: 21, barBottom: 116, card: 356, perRow: 6,
            swapPad: 110, swapGap: 92, swapIns: 46, swapQuote: 74 },
};
const geomFor = (cfg) => {
  const a = cfg.aspect || "16:9";
  if (!GEOM[a]) throw new Error(`aspect must be "16:9" or "9:16", got ${JSON.stringify(a)}`);
  return GEOM[a];
};

// Per-KIND seconds. Overridable per config with a "timing" block. These are not
// taste: the travel figure is short because three still frames cannot make a
// four-second camera move, they make a three-step stagger, so the honest move is
// to run the stagger fast enough to read as a snap-push. The card figure is the
// one to lengthen if the voiceover runs long.
const TIMING_DEFAULT = { establish: 2.6, travel: 0.13, card: 3.0, swap: 2.6 };

const esc = (s) => String(s).replace(/[&<>"]/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* Each word becomes its own span so a redaction bar inherits the real word's
   measured width. The bar shape is therefore the true sentence shape, never an
   approximation of it. Everything after the first "~" is the tail, which
   renders at reduced opacity (and whose bars dim with it). */
function words(s) {
  const raw = String(s).trim();
  const cut = raw.indexOf("~");
  const head = (cut === -1 ? raw : raw.slice(0, cut)).trim();
  const tail = cut === -1 ? "" : raw.slice(cut + 1).trim();
  const span = (w, dim) => `<span class="w${dim ? " dim" : ""}">${esc(w)}</span>`;
  const out = [];
  if (head) out.push(head.split(/\s+/).map((w) => span(w, false)).join(" "));
  if (tail) out.push(tail.split(/\s+/).map((w) => span(w, true)).join(" "));
  return out.join(" ");
}

function buildHTML(cfg, g) {
  const { W, H } = g;
  const items = cfg.items.map((raw) => (typeof raw === "string" ? { text: raw } : raw));
  const n = items.length;
  const cols = Math.min(n, cfg.perRow || (g.perRow ? g.perRow : autoCols(n, g)));
  const fontsHref = pathToFileURL(path.join(FONTS, "fonts.css")).href;
  const monoSrc = pathToFileURL(path.join(FONTS, "jetbrainsmono_latin.woff2")).href;

  const cards = items.map((it, i) => {
    const num = String(i + 1).padStart(2, "0");
    const spec = esc(it.label || cfg.specLabel || "ITEM");
    return `<figure class="card" data-i="${i + 1}">
      <span class="tab"></span>
      <div class="cardin">
        <div class="num">${num}</div>
        <div class="ct">${words(it.text)}</div>
      </div>
      <div class="spec"><span>${spec} ${num}</span><span class="dot"></span></div>
    </figure>`;
  }).join("\n");

  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8">
<title>Dossier Rail</title>
<link rel="stylesheet" href="${fontsHref}">
<style>
@font-face{font-family:'Rail Mono';src:url("${monoSrc}") format('woff2');font-weight:400;font-display:block}
:root{
  --red:#490B0C;      /* SCEPTRE RED      — her colour-archive poster */
  --bone:#F3E5C2;     /* TRANSPARENT YELLOW */
  --ink:#1D120E;      /* JAVA BROWN */
  --soil:#462E24;     /* POTTING SOIL */
  --peri:#A48CD4;     /* board's "CERULEAN" */
  /* Simi's ruling 2026-12-07: use Natalie Dawson's own display serif. It is
     Cormorant Garamond, identified by comparing native 1080p captures of her
     frames against candidates at matched size, not recalled. Weight 600 is
     where her stems land. Editorial Today stays the register's body serif
     everywhere else; this swap is scoped to the rail. See the NOTE. */
  --display:'Cormorant Garamond',Georgia,serif;
  --display-w:600;
  --hand:'Casual Human','Caveat',cursive;
  --slab:'Archivo Black',system-ui,sans-serif;
  --mono:'Rail Mono',ui-monospace,Menlo,monospace;
}
*{box-sizing:border-box;margin:0;padding:0}
body{width:${W}px;height:${H}px;overflow:hidden}
.canvas{position:relative;width:${W}px;height:${H}px;background:var(--red);
  display:flex;flex-direction:column;overflow:hidden}

/* Linen grain. The moodboard's surfaces are all textile, newsprint or film; a
   flat digital fill is the single fastest way to lose the register. */
.canvas::after{content:"";position:absolute;inset:0;pointer-events:none;z-index:9;
  opacity:.26;mix-blend-mode:overlay;
  background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3'/></filter><rect width='200' height='200' filter='url(%23n)'/></svg>")}

header{padding:${g.headPad};flex:0 0 auto;position:relative;z-index:3}
.kicker{font-family:var(--mono);font-size:${g.kicker}px;letter-spacing:.22em;
  text-transform:uppercase;color:var(--bone);opacity:.62}
h1{font-family:var(--display);font-weight:var(--display-w);font-size:${g.h1}px;line-height:1.02;
  letter-spacing:-.012em;color:var(--bone);margin-top:20px;max-width:${g.h1ch}ch}
.rule{height:2px;background:var(--bone);opacity:.3;margin-top:${g.ruleTop}px}

/* The stage stops short of the chrome band. Without this the zoomed grid slides
   underneath the counter and handle and eats them. */
.stage{flex:1 1 auto;position:relative;overflow:hidden;margin-bottom:${g.chrome}px}
.chrome{position:absolute;left:0;right:0;bottom:0;height:${g.chrome}px;background:var(--red);z-index:2}
.grid{position:absolute;top:0;left:0;transform-origin:0 0;
  display:grid;grid-template-columns:repeat(${cols},300px);gap:40px 34px;padding:40px}

.card{position:relative;background:var(--bone);height:${g.card}px;
  display:flex;flex-direction:column;
  box-shadow:14px 14px 0 var(--ink)}   /* hard offset, as KEEL's own --r-shadow is */
.tab{position:absolute;top:-26px;left:0;width:132px;height:26px;background:var(--bone)}
.tab::after{content:"";position:absolute;right:-24px;top:0;border-left:24px solid var(--bone);
  border-top:26px solid transparent}
.cardin{flex:1 1 auto;padding:26px 26px 0;display:flex;flex-direction:column}
.num{font-family:var(--slab);font-size:70px;line-height:.86;color:var(--red);opacity:.9}
.ct{font-family:var(--display);font-weight:var(--display-w);font-size:29px;line-height:1.22;
  color:var(--ink);margin-top:20px;letter-spacing:-.006em}
.w{display:inline-block}
.w.dim{opacity:.42}   /* the tail grey */

.spec{flex:0 0 auto;margin:0 26px;padding:14px 0 18px;border-top:1.5px solid var(--soil);
  display:flex;align-items:center;justify-content:space-between;
  font-family:var(--mono);font-size:15px;letter-spacing:.16em;color:var(--soil);opacity:.8}
.dot{width:9px;height:9px;border-radius:50%;background:var(--soil);opacity:.5}

/* WITHHELD. The number stays legible on purpose: the count is the hook. */
.card.hidden .w{background:var(--red);color:transparent;border-radius:1px}
.card.hidden .w.dim{opacity:.5}
.card.hidden .num{color:var(--red);opacity:.26}
.card.hidden .dot{background:var(--red)}
.blur .card.hidden .ct{filter:blur(9px)}
.blur .card.hidden .w{background:none;color:var(--ink)}

/* The live card earns the one accent in the system. Rationed: never two. */
.card.live{outline:4px solid var(--peri);outline-offset:9px}
.card.live .num{color:var(--peri)}

footer{position:absolute;left:${g.side}px;right:${g.side}px;bottom:${g.footBottom}px;z-index:3;
  display:flex;align-items:center;justify-content:space-between;
  font-family:var(--mono);font-size:${g.footSize}px;letter-spacing:.2em;color:var(--bone)}
.bar{position:absolute;left:${g.side}px;right:${g.side}px;bottom:${g.barBottom}px;height:3px;
  background:rgba(243,229,194,.22);z-index:3}
.bar i{display:block;height:100%;background:var(--bone)}

/* THE SWAP CARD. Two voices, never crossed: the hand gives the instruction,
   the serif holds the words you would actually say. */
.swap{position:absolute;inset:0;z-index:20;background:var(--red);display:none;
  flex-direction:column;align-items:center;justify-content:center;
  padding:0 ${g.swapPad}px;text-align:center}
.swap.on{display:flex}
.swap .pair{width:100%}
.swap .pair + .pair{margin-top:${g.swapGap}px}
.swap .ins{font-family:var(--hand);font-size:${g.swapIns}px;color:var(--bone);opacity:.72;
  line-height:1.2}
.swap .quote{font-family:var(--display);font-weight:var(--display-w);font-size:${g.swapQuote}px;
  line-height:1.14;letter-spacing:-.014em;color:var(--bone);margin-top:22px}
.swap .quote .dim{opacity:.42}
</style></head>
<body><div class="canvas ${cfg.mode === "blur" ? "blur" : ""}">
  <header>
    <div class="kicker">${esc(cfg.kicker || "")}</div>
    <h1>${esc(cfg.title || "")}</h1>
    <div class="rule"></div>
  </header>
  <div class="stage"><div class="grid" id="grid">${cards}</div></div>
  <div class="chrome"></div>
  <div class="bar"><i id="barfill" style="width:0%"></i></div>
  <footer><span id="counter"></span><span>${esc(cfg.handle || "@simianand")}</span></footer>
  <div class="swap" id="swap"></div>
</div>
<script>
const N = ${n};
const FILL = ${g.fill};   // share of the stage one card takes on arrival
const grid = document.getElementById('grid');
const stage = grid.parentElement;
const swapEl = document.getElementById('swap');

/* Reveal state is independent of camera position, so a travel frame can hold
   the old reveal state while the camera is already moving. */
function reveal(upto, liveK){
  [...grid.querySelectorAll('.card')].forEach((c,i)=>{
    c.classList.toggle('hidden', i+1 > upto);
    c.classList.toggle('live', i+1 === liveK);
  });
}

/* Camera for card k, measured rather than hand-tuned, so item count, row count
   and card size can all change without touching this. k=0 fits the whole grid. */
function camera(k){
  grid.style.transform = 'none';
  const cards = [...grid.querySelectorAll('.card')];
  const sw = stage.clientWidth, sh = stage.clientHeight;
  const gw = grid.scrollWidth, gh = grid.scrollHeight;
  const fit = Math.min(sw / gw, sh / gh);
  if (k === 0) return { s: fit, tx: (sw - gw*fit)/2, ty: (sh - gh*fit)/2 };

  // FILL comes from the aspect table. Tighter and the neighbours crop into
  // unreadable slabs that fight the live card instead of framing it; the
  // half-visible cards either side ARE the "more is coming" signal, so they
  // have to stay legible. The clamp below is what keeps the pan inside the
  // grid, which is also why a row boundary does not throw the camera.
  const card = cards[k-1];
  const cw = card.offsetWidth, ch = card.offsetHeight;
  let s = Math.max(Math.min((sw * FILL)/cw, (sh * FILL)/ch), fit);
  const cx = card.offsetLeft + cw/2, cy = card.offsetTop + ch/2;
  let tx = sw/2 - cx*s, ty = sh/2 - cy*s;
  if (gw*s > sw) tx = Math.min(0, Math.max(tx, sw - gw*s)); else tx = (sw - gw*s)/2;
  if (gh*s > sh) ty = Math.min(0, Math.max(ty, sh - gh*s)); else ty = (sh - gh*s)/2;
  return { s, tx, ty };
}

function applyCam(c){ grid.style.transform = 'translate(' + c.tx + 'px,' + c.ty + 'px) scale(' + c.s + ')'; }
function chrome(k, frac){
  document.getElementById('counter').textContent =
    k === 0 ? String(N).padStart(2,'0') + ' TOTAL'
            : String(k).padStart(2,'0') + ' / ' + String(N).padStart(2,'0');
  document.getElementById('barfill').style.width = (frac*100) + '%';
}

window.setFrame = (k) => {
  swapEl.classList.remove('on');
  reveal(k, k > 0 ? k : 0);
  applyCam(camera(k));
  chrome(k, k/N);
};

/* Ease out, no overshoot. Her push decelerates into the point and does not
   bounce; a bounce would read as a template preset rather than a camera. */
const ease = (t) => 1 - Math.pow(1 - t, 3);

window.setTravel = (from, to, t) => {
  swapEl.classList.remove('on');
  reveal(from, 0);                 // the destination reveals on ARRIVAL, not during
  const a = camera(from), b = camera(to), e = ease(t);
  applyCam({ s: a.s + (b.s-a.s)*e, tx: a.tx + (b.tx-a.tx)*e, ty: a.ty + (b.ty-a.ty)*e });
  chrome(from, (from + (to-from)*e)/N);
};

window.setSwap = (pairs) => {
  swapEl.innerHTML = pairs.map(p =>
    '<div class="pair">' +
      (p.ins ? '<div class="ins">' + p.ins + '</div>' : '') +
      '<div class="quote">' + p.quote + '</div>' +
    '</div>').join('');
  swapEl.classList.add('on');
};
</script></body></html>`;
}

/* The tail grey works on swap quotes too, so "~" behaves the same everywhere. */
function quoteHTML(s) {
  const raw = String(s).trim();
  const cut = raw.indexOf("~");
  if (cut === -1) return esc(raw);
  return esc(raw.slice(0, cut).trim()) + ' <span class="dim">' + esc(raw.slice(cut + 1).trim()) + "</span>";
}

async function main() {
  const cfgPath = process.argv[2];
  if (!cfgPath) {
    console.error("usage: node scripts/dossier_rail.mjs <config.json>");
    process.exit(1);
  }
  const cfg = JSON.parse(await fs.readFile(cfgPath, "utf8"));
  if (!Array.isArray(cfg.items) || !cfg.items.length) throw new Error("config.items must be a non-empty array");

  const items = cfg.items.map((raw) => (typeof raw === "string" ? { text: raw } : raw));
  const travel = cfg.travelFrames === undefined ? TRAVEL_DEFAULT : cfg.travelFrames;
  const slug = cfg.slug || "rail";
  // The aspect is in the folder name because the two renders of one script are
  // different videos, not two takes of one, and overwriting one with the other
  // is the kind of silent loss that only shows up at export.
  const tag = (cfg.aspect || "16:9").replace(":", "x");
  const outDir = cfg.outDir ? path.resolve(cfg.outDir)
                            : path.join(STUDIO, "outputs", `rail_${slug}_${tag}`);
  await fs.mkdir(outDir, { recursive: true });

  const g = geomFor(cfg);
  const { W, H } = g;
  const html = buildHTML(cfg, g);
  const htmlPath = path.join(outDir, "_source.html");
  await fs.writeFile(htmlPath, html, "utf8");

  // Build the shot list first so the manifest and the render can never drift.
  const shots = [{ kind: "establish", k: 0 }];
  items.forEach((it, idx) => {
    const k = idx + 1;
    for (let t = 1; t <= travel; t++) {
      shots.push({ kind: "travel", from: k - 1, to: k, t: t / (travel + 1) });
    }
    shots.push({ kind: "card", k });
    for (const sw of it.swaps || []) {
      const pairs = Array.isArray(sw) ? sw : [sw];
      shots.push({ kind: "swap", k, pairs });
    }
  });

  const browser = await puppeteer.launch({ args: ["--no-sandbox", "--font-render-hinting=none"] });
  const page = await browser.newPage();
  await page.setViewport({ width: W, height: H, deviceScaleFactor: cfg.scale || 1 });
  await page.goto(pathToFileURL(htmlPath).href, { waitUntil: "networkidle0" });
  await page.evaluate(() => document.fonts.ready);

  /* ASSERT THE FACES ARRIVED, rather than trusting that they did.
     A silent fallback is the worst failure this script can have: every frame
     still renders, every frame still looks deliberate, and the only way to
     catch it is to recognise a typeface across 23 stills. A renamed .woff2 or
     a typo in fonts.css is enough to cause it. `document.fonts.ready` resolves
     either way, so it proves nothing on its own.
     This checks EVERY family the rail actually paints with, not just the
     display face, because the hand and the slab fail just as quietly. Same
     check `audit.mjs` runs as `font-loaded`, and the same one dossier_cards.mjs
     makes before it screenshots. */
  const missing = await page.evaluate(() => {
    const want = [
      ["600 96px 'Cormorant Garamond'", "display serif"],
      ["400 46px 'Casual Human'", "the hand"],
      ["400 96px 'Archivo Black'", "the slab"],
      ["400 24px 'Rail Mono'", "the spec line"],
    ];
    // "AaBb01" rather than the default space: a space matches almost anything.
    return want.filter(([spec]) => !document.fonts.check(spec, "AaBb01"))
               .map(([spec, role]) => `${role} — ${spec}`);
  });
  if (missing.length) {
    await browser.close();
    throw new Error(
      `${missing.length} face(s) did not load, so every frame would have rendered in a ` +
        `fallback:\n  ${missing.join("\n  ")}\n` +
        `Check assets/fonts/fonts.css and that each .woff2 is beside it.`
    );
  }

  const manifest = [];
  for (let i = 0; i < shots.length; i++) {
    const s = shots[i];
    if (s.kind === "establish" || s.kind === "card") {
      await page.evaluate((k) => window.setFrame(k), s.k);
    } else if (s.kind === "travel") {
      await page.evaluate((a, b, t) => window.setTravel(a, b, t), s.from, s.to, s.t);
    } else {
      await page.evaluate((k) => window.setFrame(k), s.k);
      await page.evaluate((p) => window.setSwap(p),
        s.pairs.map((p) => ({ ins: p.ins ? esc(p.ins) : "", quote: quoteHTML(p.quote) })));
    }
    const name = `frame_${String(i).padStart(3, "0")}.png`;
    await page.screenshot({ path: path.join(outDir, name), clip: { x: 0, y: 0, width: W, height: H } });
    manifest.push({ file: name, ...s });
  }
  await browser.close();

  const counts = manifest.reduce((a, m) => ((a[m.kind] = (a[m.kind] || 0) + 1), a), {});

  // ---- THE TIMING LAYER (editor-agnostic) -------------------------------
  // Nothing below knows what editor this is going into. A frame's duration is
  // a property of its KIND, so a 5-point video and a 26-point video are timed
  // by the same four numbers and neither is timed by hand.
  const timing = { ...TIMING_DEFAULT, ...(cfg.timing || {}) };
  const fps = cfg.fps || 30;
  const q = (sec) => Math.round(sec * fps) / fps;  // snap to the frame grid
  let cursor = 0;
  const cuts = manifest.map((m, i) => {
    const dur = q(timing[m.kind]);
    const row = { i, file: m.file, kind: m.kind, start: q(cursor), dur, end: q(cursor + dur) };
    cursor += dur;
    return row;
  });
  const runtime = q(cursor);

  const tc = (sec) => {
    const f = Math.round(sec * fps);
    const ff = f % fps, ss = Math.floor(f / fps) % 60, mm = Math.floor(f / (fps * 60));
    const pad = (n) => String(n).padStart(2, "0");
    return `00:${pad(mm)}:${pad(ss)}:${pad(ff)}`;
  };

  await fs.writeFile(path.join(outDir, "edl.json"), JSON.stringify({
    slug, fps, runtime, aspect: cfg.aspect || "16:9", width: W, height: H, timing, cuts,
  }, null, 2));

  await fs.writeFile(path.join(outDir, "cuts.csv"),
    "index,file,kind,start_sec,duration_sec,end_sec,start_tc,end_tc\n" +
    cuts.map((c) => [c.i, c.file, c.kind, c.start.toFixed(3), c.dur.toFixed(3),
                     c.end.toFixed(3), tc(c.start), tc(c.end)].join(",")).join("\n") + "\n");

  await fs.writeFile(path.join(outDir, "frames.json"), JSON.stringify({
    slug, mode: cfg.mode || "redact", layout: "grid", aspect: cfg.aspect || "16:9",
    width: W, height: H, items: items.length,
    travelFrames: travel, total: manifest.length, fps, runtime, counts, timing, frames: manifest,
    note: "EDITOR-AGNOSTIC. Three ways in, cheapest first. (1) Run " +
          "scripts/seq2mp4.swift on this folder and drop the single .mp4 into CapCut, " +
          "Edits, Premiere or Resolve; the timing is already baked. (2) Import the PNGs " +
          "as an image sequence and set every clip to the same length, then stretch the " +
          "card frames; cuts.csv has the exact numbers. (3) Hand-time from cuts.csv, " +
          "which carries both seconds and timecode. Kinds: establish = the open, held " +
          "under the hook; travel = the camera push, short on purpose so three stills " +
          "read as movement rather than three cuts; card = the beat lands, hold it while " +
          "you say the line; swap = cut here while you teach the point.",
  }, null, 2));

  // A single machine-readable line so no caller has to re-derive this path.
  // rail.sh used to recompute it from the config and silently encoded the wrong
  // folder the moment the aspect tag entered the name.
  console.log(`OUTDIR\t${outDir}`);
  console.log(`${manifest.length} frames -> ${outDir}`);
  console.log(Object.entries(counts).map(([k, v]) => `${k}:${v}`).join("  "));
  console.log(`${W}x${H} (${cfg.aspect || "16:9"})  runtime ${runtime.toFixed(2)}s @ ${fps}fps  ->  edl.json, cuts.csv`);
}

main().catch((e) => { console.error(e); process.exit(1); });
