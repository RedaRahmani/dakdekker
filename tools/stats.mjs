import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
  args: ['--headless=new', '--enable-unsafe-swiftshader', '--use-gl=angle', '--use-angle=swiftshader', '--no-sandbox'],
  defaultViewport: { width: 1280, height: 720 },
});
const page = await browser.newPage();
await page.goto('http://localhost:8734/preview.html?t=12.4', { waitUntil: 'networkidle0' });
await page.waitForFunction('window.__READY === true', { timeout: 60000 });
const info = await page.evaluate(() => {
  const r = window.__hero.renderer.info;
  return { calls: r.render.calls, triangles: r.render.triangles, geometries: r.memory.geometries, textures: r.memory.textures, programs: r.programs.length };
});
console.log(JSON.stringify(info, null, 2));
await browser.close();
