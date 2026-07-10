/* Headless screenshot harness: captures the hero at given timeline times.
   usage: node tools/shot.mjs "0,2.5,5,7,9,11,12.6" [outdir] [extraQuery] [name] */
import puppeteer from 'puppeteer-core';
import { mkdir } from 'node:fs/promises';

const times = (process.argv[2] || '0,3,6,9,12.6').split(',').map(Number);
const outdir = process.argv[3] || 'shots';
const extra = process.argv[4] || '';
const name = process.argv[5] || 't';
const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

await mkdir(outdir, { recursive: true });

const W = Number(process.env.SHOT_W || 1440);
const H = Number(process.env.SHOT_H || 810);
const browser = await puppeteer.launch({
  executablePath: chrome,
  headless: true,
  args: [
    '--headless=new',
    '--enable-unsafe-swiftshader',
    '--use-gl=angle', '--use-angle=swiftshader',
    '--no-sandbox', '--disable-dev-shm-usage',
    `--window-size=${W},${H}`,
  ],
  defaultViewport: { width: W, height: H, deviceScaleFactor: 1 },
});

const page = await browser.newPage();
page.on('console', (m) => { if (m.type() === 'error') console.log('[console.error]', m.text()); });
page.on('pageerror', (e) => console.log('[pageerror]', e.message));

for (const t of times) {
  const url = `http://localhost:8734/preview.html?t=${t}&copy=0${extra ? `&${extra}` : ''}`;
  await page.goto(url, { waitUntil: 'networkidle0', timeout: 60000 });
  await page.waitForFunction('window.__READY === true', { timeout: 60000 });
  await new Promise((r) => setTimeout(r, 250));
  const file = `${outdir}/${name}${String(t).replace('.', '_')}.png`;
  await page.screenshot({ path: file });
  console.log('saved', file);
}

await browser.close();
