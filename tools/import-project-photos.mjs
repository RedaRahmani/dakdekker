/* Convert root {n}-{before,after}.jpg → cropped q82 WebP in the project
   folders. Aspect matches the slider slot exactly (WorkShowcase.jsx):
   featured (project 1) = 16/10, grid cards = 4/3.
   Portrait sources get a 40%-from-top vertical crop bias so gable peaks
   and chimneys survive; the SAME deterministic crop applies to both
   phases of a pair → the before/after stay aligned under the divider. */
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const ROOT = '/home/dakdekker';
const jobs = [
  { n: 1, slug: 'amsterdam-ceintuurbaan-dakpannen', ar: 16 / 10 }, // featured
  { n: 2, slug: 'haarlem-kleverpark-epdm', ar: 4 / 3 },
  { n: 3, slug: 'utrecht-tuindorp-dakrenovatie', ar: 4 / 3 },
  { n: 4, slug: 'den-haag-statenkwartier-dakgoot', ar: 4 / 3 },
];

for (const { n, slug, ar } of jobs) {
  const dir = `${ROOT}/public/images/projects/${slug}`;
  await mkdir(dir, { recursive: true });
  for (const phase of ['before', 'after']) {
    const src = `${ROOT}/${n}-${phase}.jpg`;
    const meta = await sharp(src).metadata();
    // largest crop window with the target aspect
    let cw = meta.width;
    let ch = Math.round(cw / ar);
    if (ch > meta.height) { ch = meta.height; cw = Math.round(ch * ar); }
    const portrait = meta.height > meta.width;
    const left = Math.round((meta.width - cw) / 2);
    const top = Math.round((meta.height - ch) * (portrait ? 0.4 : 0.5));
    const out = `${dir}/${phase}.webp`;
    const info = await sharp(src)
      .extract({ left, top, width: cw, height: ch })
      .resize({ width: Math.min(cw, 1600), withoutEnlargement: true }) // never upscale
      .webp({ quality: 82 })
      .toFile(out);
    console.log(`${n}-${phase}: ${meta.width}x${meta.height} → crop ${cw}x${ch} @(${left},${top}) → ${info.width}x${info.height} ${(info.size / 1024).toFixed(0)} kB  ${out.replace(ROOT, '')}`);
  }
}
