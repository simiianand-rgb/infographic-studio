/* dossier_cards.mjs — the full-frame CARD template renderer.
   Usage: node scripts/dossier_cards.mjs <config.json>

   WHAT IT MAKES. One PNG per card, full frame, plus cards.json. These are the
   stills you drop on a timeline between takes. They carry no timing of their
   own, which is the point: a card is held for as long as the sentence under it
   takes to say, and that is a decision made in the edit, not here.

   WHY A SEPARATE SCRIPT FROM dossier_rail.mjs. The rail is a camera moving over
   a map and its frames only make sense in sequence. A card is a single held
   frame with no before and no after, so it wants a different config shape (a
   flat list, no travel, no reveal state) and a different ground. Folding the
   two together would mean a config where half the keys are dead on every run.

   THE SPEC IS MEASURED, NOT INVENTED. Every number marked (M) below was read
   off native-1080p captures of the Natalie Dawson execution, frame by frame,
   during the 2026-12-07 teardown. Numbers marked (C) are choices made where no
   measurement exists; they are flagged so a later measurement can replace them
   without anyone having to guess which was which.

     ground      #F5F5F5 to #F8F8F8, ~97% of the painted frame            (M)
     ink         #000000 at the stroke core                               (M)
     tail grey   #484848 on the de-emphasised words                       (M)
     serif       Cormorant Garamond 600 at 8.9% of the SHORT side         (M)
     leading     1.5x                                                     (M)
     script      45% of the serif size, baseline ~110px above it at 1080  (M)
     position    centred optically, a little above true centre            (M)
     side pad    15.6% of the frame width                                 (C)
     pair gap    10% of the short side                                    (C)

   THE SHORT-SIDE RULE. Her cards are 16:9 and the type is 8.9% of frame HEIGHT.
   On a 16:9 frame the height IS the short side, so the two readings agree. They
   stop agreeing the moment you cut a Reel: 8.9% of 1920 is 171px, which is a
   poster, not a card. Sizing off the short side keeps the physical type size
   identical across every aspect, which is what actually makes a card set read
   as one set.

   THE TAIL GREY. A "~" in a line drops everything after it to #484848. Same
   convention as dossier_rail.mjs, deliberately, so one writer's habit covers
   both scripts. Two weights of attention in one phrase, no highlighter, no box.

   ON TAKING HER GROUND. registers/NOTE-ANALOG-EXECUTIVE-GLAMOUR.md §5 records
   that the rail deliberately did NOT take her cream ground, because a register
   one hue from its reference is imitation with a paint job. Simi overruled that
   for the cards on 2026-12-07 and reaffirmed it: she wants the card set to match
   hers so it can be saved as a template. The ruling is hers and it is recorded
   here rather than argued again. `ground` and `ink` are config keys, so moving
   the set onto Simi's own palette later is a two-line edit, not a rebuild.
*/
import puppeteer from "puppeteer";
import { promises as fs } from "fs";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STUDIO = path.resolve(__dirname, "..");
const FONTS = path.join(STUDIO, "assets", "fonts");

const GEOM = {
  "16:9": { W: 1920, H: 1080 },
  "9:16": { W: 1080, H: 1920 },
  "4:5": { W: 1080, H: 1350 },
  "1:1": { W: 1080, H: 1080 },
};

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/* "a line ~ and the quiet part" -> the quiet part goes to the tail grey. */
function tail(s) {
  const i = String(s).indexOf("~");
  if (i < 0) return esc(s);
  const head = esc(String(s).slice(0, i).trimEnd());
  const rest = esc(String(s).slice(i + 1).trimStart());
  return `${head} <span class="dim">${rest}</span>`;
}

function buildHTML(card, cfg, g) {
  const { W, H } = g;
  const short = Math.min(W, H);
  const serif = Math.round(short * 0.089); //  96px at a 1080 short side   (M)
  const script = Math.round(serif * 0.45); //  45% of the serif            (M)
  const scriptGap = Math.round(short * 0.062); // tuned so baseline-to-baseline lands at ~110px (M)
  const pad = Math.round(W * 0.156); //                                    (C)
  const pairGap = Math.round(short * 0.1); //                              (C)

  const ground = cfg.ground || "#F6F6F6";
  const ink = cfg.ink || "#000000";
  const dim = cfg.dim || "#484848";

  const fontsHref = pathToFileURL(path.join(FONTS, "fonts.css")).href;

  const blocks = (card.blocks || [])
    .map((b) => {
      const s = b.script
        ? `<div class="scr">${esc(b.script)}</div>`
        : "";
      const lines = String(b.line || "")
        .split("\n")
        .map((l) => `<div class="ln">${tail(l)}</div>`)
        .join("");
      return `<div class="blk">${s}<div class="serif">${lines}</div></div>`;
    })
    .join("");

  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8">
<title>Card</title>
<link rel="stylesheet" href="${fontsHref}">
<style>
:root{
  --ground:${ground};
  --ink:${ink};
  --dim:${dim};
  --display:'Cormorant Garamond',Georgia,serif;
  --display-w:600;
  --hand:'Casual Human','Caveat',cursive;
}
*{box-sizing:border-box;margin:0;padding:0}
body{width:${W}px;height:${H}px;overflow:hidden}
.card{width:${W}px;height:${H}px;background:var(--ground);
  display:flex;flex-direction:column;align-items:center;justify-content:center;
  padding:0 ${pad}px;text-align:center;
  /* centred OPTICALLY, not mathematically: a centred block of type reads low. */
  transform:translateY(-2.2%)}
.blk + .blk{margin-top:${pairGap}px}
.scr{font-family:var(--hand);font-size:${script}px;color:var(--ink);
  line-height:1;margin-bottom:${scriptGap}px;letter-spacing:.02em}
.serif{font-family:var(--display);font-weight:var(--display-w);
  font-size:${serif}px;line-height:1.5;color:var(--ink)}
.serif .dim{color:var(--dim)}
.ln{text-wrap:balance}
</style></head>
<body><div class="card">${blocks}</div></body></html>`;
}

async function main() {
  const cfgPath = process.argv[2];
  if (!cfgPath) {
    console.error("usage: node scripts/dossier_cards.mjs <config.json>");
    process.exit(1);
  }
  const cfg = JSON.parse(await fs.readFile(path.resolve(cfgPath), "utf8"));
  const aspect = cfg.aspect || "16:9";
  const g = GEOM[aspect];
  if (!g) throw new Error(`aspect must be one of ${Object.keys(GEOM).join(", ")}, got ${JSON.stringify(aspect)}`);

  const slug = cfg.slug || "cards";
  const tag = aspect.replace(":", "x");
  const outDir = cfg.outDir
    ? path.resolve(cfg.outDir)
    : path.join(STUDIO, "outputs", `cards_${slug}_${tag}`);
  await fs.mkdir(outDir, { recursive: true });

  const browser = await puppeteer.launch({
    args: ["--no-sandbox", "--font-render-hinting=none"],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: g.W, height: g.H, deviceScaleFactor: 1 });

  const manifest = [];
  const overflows = [];
  for (let i = 0; i < cfg.cards.length; i++) {
    const card = cfg.cards[i];
    const name = `card-${String(i + 1).padStart(2, "0")}.png`;

    /* The page is written to disk and NAVIGATED to, never setContent'd. A
       file:// stylesheet is blocked from an about:blank document, so setContent
       renders the whole card in a fallback serif and reports success. That is
       exactly the silent-fallback failure audit.mjs gates with `font-loaded`,
       and it shipped one wrong card set before this comment existed. */
    const htmlPath = path.join(outDir, `_${name.replace(/\.png$/, "")}.html`);
    await fs.writeFile(htmlPath, buildHTML(card, cfg, g));
    await page.goto(pathToFileURL(htmlPath).href, { waitUntil: "networkidle0" });
    await page.evaluate(() => document.fonts.ready);

    /* Assert the face actually arrived, rather than trusting that it did. */
    const loaded = await page.evaluate(() =>
      document.fonts.check("600 96px 'Cormorant Garamond'")
    );
    if (!loaded) {
      throw new Error(
        "Cormorant Garamond did not load. Check assets/fonts/fonts.css and that " +
          "cormorantgaramond_var.woff2 is beside it."
      );
    }

    /* A card is a held still, so nothing may run off it. A line too long for
       the frame is a WRITING problem, and saying so beats clipping it. */
    const h = await page.evaluate(() => {
      const el = document.querySelector(".card");
      return Math.ceil(el.scrollHeight);
    });
    if (h > g.H) overflows.push({ name, contentHeight: h, frame: g.H });

    await page.screenshot({
      path: path.join(outDir, name),
      clip: { x: 0, y: 0, width: g.W, height: g.H },
    });
    manifest.push({ i: i + 1, file: name, blocks: card.blocks });
    console.log(`  ${name}`);
  }

  await browser.close();

  if (overflows.length) {
    console.error(`\n${overflows.length} card(s) do not fit the frame:`);
    for (const o of overflows) {
      console.error(`  ${o.name}  content ${o.contentHeight}px in a ${o.frame}px frame — shorten the line`);
    }
  }
  await fs.writeFile(
    path.join(outDir, "cards.json"),
    JSON.stringify({ slug, aspect, width: g.W, height: g.H, cards: manifest }, null, 2)
  );
  console.log(`${manifest.length} card(s), ${g.W}x${g.H}`);
  console.log(`OUTDIR\t${outDir}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
