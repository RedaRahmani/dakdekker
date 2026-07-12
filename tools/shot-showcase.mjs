/* Screenshots of the "Ons werk" showcase section (real images) at 1440px
   and 375px into shots/showcase-real-images/.

   usage:  npm run build && npm start   (in another terminal)
           node tools/shot-showcase.mjs
           APP_URL=http://localhost:3000 to override the target.        */
import { mkdir } from 'node:fs/promises';
import puppeteer from 'puppeteer-core';
import { findChrome, HEADLESS_ARGS } from './chrome.mjs';

const APP = process.env.APP_URL || 'http://localhost:3000';
const OUT = 'shots/showcase-real-images';
await mkdir(OUT, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: findChrome(),
  headless: true,
  args: HEADLESS_ARGS,
});
const page = await browser.newPage();
page.on('pageerror', (e) => console.log('[pageerror]', e.message));

for (const w of [1440, 375]) {
  await page.setViewport({ width: w, height: w === 375 ? 812 : 900, deviceScaleFactor: 2 });
  await page.goto(`${APP}/`, { waitUntil: 'networkidle0', timeout: 120000 });
  // bring the section into view so the entrance reveals + lazy images fire
  await page.evaluate(() => document.querySelector('#projecten')?.scrollIntoView({ block: 'start' }));
  await new Promise((r) => setTimeout(r, 1500));
  const el = await page.$('#projecten');
  if (!el) { console.error('no #projecten section found'); break; }
  const file = `${OUT}/showcase-${w}.png`;
  await el.screenshot({ path: file });
  console.log('saved', file);
}

await browser.close();
