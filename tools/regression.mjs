/* Visual regression harness: captures the FINISHED house (t=12.6) at the
   four layout breakpoints, on a first visit (cold: procedural generation)
   and after a reload (warm: texture cache restored), into shots/regression/.

   usage:            node tools/regression.mjs
   with the app:     APP_URL=http://localhost:3000 node tools/regression.mjs
                     (also captures the real Next.js home page hero at each
                     width — run `npm run build && npm start` first)

   What to eyeball in the output (see BUILD-NOTES.md):
   - brick bond repetition between the two large facades (6-variant pool)
   - brick sharpness at 1024px textures on the enlarged hero
   - first vs restored color fidelity (files differing only by -first/-restored)
   - marker/pill alignment per breakpoint (app-*.png, needs APP_URL)      */
import http from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import puppeteer from 'puppeteer-core';
import { findChrome, HEADLESS_ARGS } from './chrome.mjs';

const WIDTHS = [1440, 1180, 1000, 640];
const T = '12.6';
const OUT = 'shots/regression';
await mkdir(OUT, { recursive: true });

/* --- static server for preview.html (ephemeral port) --- */
const root = normalize(join(import.meta.dirname, '..'));
const types = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.png': 'image/png' };
const server = http.createServer(async (req, res) => {
  try {
    const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    const file = normalize(join(root, path === '/' ? '/preview.html' : path));
    if (!file.startsWith(root)) { res.writeHead(403); res.end(); return; }
    const data = await readFile(file);
    res.writeHead(200, { 'content-type': types[extname(file)] || 'application/octet-stream' });
    res.end(data);
  } catch { res.writeHead(404); res.end('not found'); }
});
await new Promise((r) => server.listen(0, r));
const port = server.address().port;

const browser = await puppeteer.launch({
  executablePath: findChrome(),
  headless: true,
  args: HEADLESS_ARGS,
});

for (const w of WIDTHS) {
  const h = Math.round((w * 9) / 16);
  // fresh incognito context per width → the first load is a true first visit
  const ctx = await browser.createBrowserContext();
  const page = await ctx.newPage();
  await page.setViewport({ width: w, height: h, deviceScaleFactor: 1 });
  page.on('pageerror', (e) => console.log(`[pageerror ${w}]`, e.message));

  const url = `http://localhost:${port}/preview.html?t=${T}&copy=0`;
  await page.goto(url, { waitUntil: 'networkidle0', timeout: 120000 });
  await page.waitForFunction('window.__READY === true', { timeout: 120000 });
  await new Promise((r) => setTimeout(r, 300));
  await page.screenshot({ path: `${OUT}/preview-${w}-first.png` });
  console.log(`saved ${OUT}/preview-${w}-first.png (cold)`);

  // let the idle-time persist write the texture cache, then reload = warm path
  await new Promise((r) => setTimeout(r, 2500));
  await page.goto(url, { waitUntil: 'networkidle0', timeout: 120000 });
  await page.waitForFunction('window.__READY === true', { timeout: 120000 });
  await new Promise((r) => setTimeout(r, 300));
  await page.screenshot({ path: `${OUT}/preview-${w}-restored.png` });
  console.log(`saved ${OUT}/preview-${w}-restored.png (warm)`);

  /* real home page (markers/pills/breakpoints) — animated hero, so wait
     for the assembly (5s) to finish before shooting */
  if (process.env.APP_URL) {
    await page.goto(`${process.env.APP_URL}/`, { waitUntil: 'networkidle0', timeout: 120000 });
    await new Promise((r) => setTimeout(r, 7500));
    await page.screenshot({ path: `${OUT}/app-${w}.png` });
    console.log(`saved ${OUT}/app-${w}.png`);
  }

  await ctx.close();
}

await browser.close();
server.close();
console.log('done — eyeball checklist is in BUILD-NOTES.md');
