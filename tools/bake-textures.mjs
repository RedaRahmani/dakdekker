/* Static texture bake: generates every cacheable texture set in a headless
   Chrome and writes them as PNGs to /public/textures/house/<TEXTURE_VERSION>/
   so even a visitor's FIRST paint skips procedural generation entirely.

   usage:  npm run bake:textures          (requires a local Chrome/Chromium;
           CHROME=/path/to/chrome npm run bake:textures  to override)

   Re-run whenever TEXTURE_VERSION in lib/house/textures.js is bumped.     */
import http from 'node:http';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import puppeteer from 'puppeteer-core';
import { findChrome, HEADLESS_ARGS } from './chrome.mjs';

/* --- tiny static server (same as serve.mjs, ephemeral port) --- */
const root = normalize(join(import.meta.dirname, '..'));
const types = {
  '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript',
  '.json': 'application/json', '.wasm': 'application/wasm',
};
const server = http.createServer(async (req, res) => {
  try {
    let path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    const file = normalize(join(root, path));
    if (!file.startsWith(root)) { res.writeHead(403); res.end(); return; }
    const data = await readFile(file);
    res.writeHead(200, { 'content-type': types[extname(file)] || 'application/octet-stream' });
    res.end(data);
  } catch { res.writeHead(404); res.end('not found'); }
});
await new Promise((r) => server.listen(0, r));
const port = server.address().port;

/* --- run the generators in a real browser (they need canvas 2D) --- */
const browser = await puppeteer.launch({
  executablePath: findChrome(),
  headless: true,
  args: HEADLESS_ARGS,
  defaultViewport: { width: 800, height: 600 },
});
const page = await browser.newPage();
page.on('pageerror', (e) => { console.error('[pageerror]', e.message); });
await page.goto(`http://localhost:${port}/tools/bake.html`, { waitUntil: 'networkidle0', timeout: 60000 });
await page.waitForFunction('window.__BAKE_READY === true', { timeout: 60000 });

console.log('generating texture sets (the 1024 brick set takes a few seconds)…');
const { version, files } = await page.evaluate('window.__bake()', { timeout: 120000 });

const outdir = join(root, 'public', 'textures', 'house', version);
await mkdir(outdir, { recursive: true });
let total = 0;
for (const { name, key, dataURL } of files) {
  const buf = Buffer.from(dataURL.split(',')[1], 'base64');
  const file = join(outdir, `${name}-${key}.png`);
  await writeFile(file, buf);
  total += buf.length;
  console.log(`  ${name}-${key}.png  ${(buf.length / 1024).toFixed(0)} kB`);
}
console.log(`baked ${files.length} textures (${(total / 1024 / 1024).toFixed(1)} MB) → public/textures/house/${version}/`);

await browser.close();
server.close();
