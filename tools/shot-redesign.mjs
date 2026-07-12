/* Section review shots: every homepage section at 1440px and 375px
   into shots/redesign/ by default, or any dir: node tools/shot-redesign.mjs shots/soul

   usage:  npm run build && npm start   (in another terminal)
           node tools/shot-redesign.mjs
           APP_URL=http://localhost:3000 to override.                 */
import { mkdir } from 'node:fs/promises';
import puppeteer from 'puppeteer-core';
import { findChrome, HEADLESS_ARGS } from './chrome.mjs';

const APP = process.env.APP_URL || 'http://localhost:3000';
const OUT = process.argv[2] || 'shots/redesign';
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
  // walk the page once so reveals fire and lazy images load, then return
  await page.evaluate(async () => {
    for (let y = 0; y <= document.body.scrollHeight; y += 700) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
  });
  await new Promise((r) => setTimeout(r, 7000)); // let the 3D assembly finish

  const sections = await page.$$('main > section, footer');
  for (let i = 0; i < sections.length; i++) {
    const name = await sections[i].evaluate((el) =>
      el.id || el.className.split(' ').filter((c) => c !== 'section').join('-') || el.tagName.toLowerCase());
    await sections[i].evaluate((el) => el.scrollIntoView({ block: 'start' }));
    await new Promise((r) => setTimeout(r, 450));
    const file = `${OUT}/${w}-${String(i).padStart(2, '0')}-${name.slice(0, 28)}.png`;
    try {
      await sections[i].screenshot({ path: file });
      console.log('saved', file);
    } catch (e) {
      console.log('skip', name, e.message);
    }
  }
  await page.screenshot({ path: `${OUT}/${w}-full.png`, fullPage: true });
  console.log(`saved ${OUT}/${w}-full.png`);
}

await browser.close();
