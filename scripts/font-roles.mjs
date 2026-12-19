/* font-roles.mjs — which font each text ROLE actually rendered in, read from the browser's own
   font matching (CDP getPlatformFontsForNode), not from CSS. Catches silent fallbacks.
     node scripts/font-roles.mjs <file.html> [--json]
   Roles: headline (first h1/h2/.h/.hd-title/.tz-title), subhead, body/labels (largest-count text style),
   hand/notes (cursive family), foot. Also reports whether a producer refused to draw (.refuse). */
import puppeteer from "puppeteer";
import path from "node:path";
import { pathToFileURL } from "node:url";

const file = path.resolve(process.argv[2]); const asJson = process.argv.includes("--json");
const b = await puppeteer.launch(); const p = await b.newPage();
await p.setViewport({ width: 1400, height: 1000 });
await p.goto(pathToFileURL(file).href); await p.evaluate(() => document.fonts.ready); await new Promise(r => setTimeout(r, 1000));
const cdp = await p.target().createCDPSession(); await cdp.send("DOM.enable"); await cdp.send("CSS.enable");
const { root } = await cdp.send("DOM.getDocument", { depth: -1 });

// mark one element per role in the page, then ask CDP for each
const roles = await p.evaluate(() => {
  const textEls = [...document.querySelectorAll("body *")].filter(e => [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) && e.getBoundingClientRect().width > 0);
  const pick = (role, el) => { if (el && !el.dataset.role) { el.dataset.role = role; return role; } };
  const out = [];
  const h = document.querySelector("h1, .hd-title, .tz-title, .h, h2"); if (h) { const t = [...h.querySelectorAll("*")].find(x => textEls.includes(x)) || h; out.push(pick("headline", textEls.includes(h) ? h : t)); }
  const sub = document.querySelector(".lede, .hd-sub, .sub, .tz-sub, .subhead"); if (sub) out.push(pick("subhead", sub));
  const hand = textEls.find(e => /caveat|casual|hand|walona|cursive/i.test(getComputedStyle(e).fontFamily) && !e.dataset.role); if (hand) out.push(pick("hand/notes", hand));
  const footBox = document.querySelector(".foot, .hd-foot, .tz-foot, footer, .source"); const foot = footBox && (textEls.includes(footBox) ? footBox : textEls.find(e => footBox.contains(e))); if (foot) out.push(pick("foot/source", foot));
  const counts = {}; for (const e of textEls) { if (e.dataset.role) continue; const k = getComputedStyle(e).fontFamily; (counts[k] ||= []).push(e); }
  const body = Object.values(counts).sort((a, b) => b.length - a.length)[0]; if (body) out.push(pick("labels/body", body[0]));
  return { roles: out.filter(Boolean), refused: !!document.querySelector(".refuse") };
});
const fonts = [];
for (const role of roles.roles) {
  try {
    const { nodeId } = await cdp.send("DOM.querySelector", { nodeId: root.nodeId, selector: `[data-role="${role}"]` });
    const { fonts: pf } = await cdp.send("CSS.getPlatformFontsForNode", { nodeId });
    const css = await p.$eval(`[data-role="${role}"]`, e => getComputedStyle(e).fontFamily);
    const rendered = pf.sort((a, b) => b.glyphCount - a.glyphCount).map(f => f.familyName).join(" + ");
    const first = css.split(",")[0].replace(/["']/g, "").trim().toLowerCase();
    if (!rendered) { fonts.push({ role, css, rendered: "(no glyphs drawn: empty or hidden)", fallback: false }); continue; }
    fonts.push({ role, css, rendered, fallback: !rendered.toLowerCase().includes(first.split(" ")[0]) });
  } catch {}
}
await b.close();
if (asJson) console.log(JSON.stringify({ refused: roles.refused, fonts }));
else { console.log(path.basename(file) + (roles.refused ? "  REFUSED" : "")); for (const f of fonts) console.log(`  ${f.role.padEnd(12)} ${f.rendered}${f.fallback ? "   FALLBACK (css: " + f.css + ")" : ""}`); }
