/* Cross-platform Chrome/Chromium resolver for the puppeteer-core tools.
   Override with:  CHROME=/path/to/chrome node tools/<tool>.mjs        */
import { existsSync } from 'node:fs';

const CANDIDATES = [
  process.env.CHROME,
  // Windows
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  // macOS
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  // Linux
  '/usr/bin/google-chrome-stable',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  '/snap/bin/chromium',
];

export function findChrome() {
  const hit = CANDIDATES.filter(Boolean).find((p) => existsSync(p));
  if (!hit) {
    console.error(
      'No Chrome/Chromium found. Install Chrome or point the tool at one:\n' +
      '  CHROME=/path/to/chrome node tools/<tool>.mjs',
    );
    process.exit(1);
  }
  return hit;
}

export const HEADLESS_ARGS = [
  '--headless=new',
  '--enable-unsafe-swiftshader',
  '--use-gl=angle', '--use-angle=swiftshader',
  '--no-sandbox', '--disable-dev-shm-usage',
];
