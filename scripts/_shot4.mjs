// Scratch: screenshot the visual-system explainer at desktop width.
// Repointed to a repo-relative path on extraction; it used to carry an absolute
// /Users/simianand/... URL that only resolved on one machine.
import puppeteer from 'puppeteer';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const target = path.resolve(here, '../How-The-Visual-System-Works_v1.html');

const b = await puppeteer.launch();
const p = await b.newPage();
await p.setViewport({ width: 1440, height: 2400, deviceScaleFactor: 2 });
await p.goto(pathToFileURL(target).href, { waitUntil: 'networkidle0' });
await p.screenshot({ path: path.resolve(here, '../_shot4.png'), fullPage: true });
await b.close();
