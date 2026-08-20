import puppeteer from "puppeteer";
const SP = "/private/tmp/claude-501/-Users-simianand-Documents-CLAUDE-PROJECTS-Projects-SIMI-OS/964753ce-44c6-4ff1-861e-b65739da4a8f/scratchpad";
const b = await puppeteer.launch({ headless: "new" });
const p = await b.newPage();
await p.setViewport({ width: 1000, height: 900, deviceScaleFactor: 2 });
await p.goto("file:///Users/simianand/Documents/CLAUDE%20PROJECTS/Projects/SIMI%20OS/Projects/Infographic%20Studio/How-The-Visual-System-Works_v1.html", { waitUntil: "networkidle0" });
await p.evaluate(() => document.fonts.ready);
await (await p.$("figure svg")).screenshot({ path: SP + "/explainer_diagram.png" });
await b.close();
