/* Screenshot the production Next.js app (desktop + mobile). */
import puppeteer from 'puppeteer-core';

const wait = Number(process.argv[2] || 16000);

const browser = await puppeteer.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
  args: ['--headless=new', '--enable-unsafe-swiftshader', '--use-gl=angle', '--use-angle=swiftshader', '--no-sandbox', '--window-size=1440,900'],
  defaultViewport: null,
});

const page = await browser.newPage();
page.on('pageerror', (e) => console.log('[pageerror]', e.message));

// desktop
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
await page.goto('http://localhost:3311/', { waitUntil: 'networkidle0', timeout: 90000 });
await new Promise((r) => setTimeout(r, wait));
await page.screenshot({ path: 'shots/site-desktop.png' });
await page.screenshot({ path: 'shots/site-desktop-full.png', fullPage: true });

// mobile
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await page.goto('http://localhost:3311/', { waitUntil: 'networkidle0', timeout: 90000 });
await new Promise((r) => setTimeout(r, wait));
await page.screenshot({ path: 'shots/site-mobile.png', fullPage: true });

console.log('saved site-desktop.png, site-desktop-full.png, site-mobile.png');
await browser.close();
