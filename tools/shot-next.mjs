/* Screenshot the production Next.js app (live autoplay, sampled over time). */
import puppeteer from 'puppeteer-core';

const browser = await puppeteer.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
  args: ['--headless=new', '--enable-unsafe-swiftshader', '--use-gl=angle', '--use-angle=swiftshader', '--no-sandbox', '--window-size=1440,810'],
  defaultViewport: { width: 1440, height: 810 },
});
const page = await browser.newPage();
page.on('pageerror', (e) => console.log('[pageerror]', e.message));
await page.goto('http://localhost:3311/', { waitUntil: 'networkidle0', timeout: 90000 });
await new Promise((r) => setTimeout(r, 3000));
await page.screenshot({ path: 'shots/next-mid.png' });
await new Promise((r) => setTimeout(r, 14000));
await page.screenshot({ path: 'shots/next-final.png' });
console.log('saved next-mid.png / next-final.png');
await browser.close();
