/* Static texture bake — NODE version, no browser needed.
   Runs the procedural generators from lib/house/textures.js on a native
   canvas (@napi-rs/canvas) and writes PNGs to
   public/textures/house/<TEXTURE_VERSION>/ so a visitor's FIRST paint
   skips generation entirely (the loader's static tier).

   usage:  npm run bake:textures
   Re-run whenever TEXTURE_VERSION is bumped.

   (tools/bake-textures.mjs is the older Chrome-based equivalent; this one
   is preferred — it works anywhere Node runs. The baked sets must not use
   fillText — brick/plinth/tile/underlayment don't.)                     */
import { mkdir, writeFile } from 'node:fs/promises';
import { join, normalize } from 'node:path';
import { createCanvas } from '@napi-rs/canvas';

/* minimal DOM shim: the generators only call document.createElement('canvas') */
globalThis.document = {
  createElement(tag) {
    if (tag !== 'canvas') throw new Error(`unexpected createElement(${tag})`);
    return createCanvas(1, 1);
  },
};

const {
  brickTextureSet, plinthTextureSet, tileSurfaceSet, underlaymentTexture,
  TEXTURE_VERSION,
} = await import('../lib/house/textures.js');

const root = normalize(join(import.meta.dirname, '..'));
const outdir = join(root, 'public', 'textures', 'house', TEXTURE_VERSION);
await mkdir(outdir, { recursive: true });

const PBR = ['map', 'normalMap', 'roughnessMap'];
const jobs = [
  ['brick-1024', () => brickTextureSet({ seed: 7, size: 1024 }), PBR], // quality: high
  ['brick-512', () => brickTextureSet({ seed: 7, size: 512 }), PBR],   // quality: med
  ['plinth-512', () => plinthTextureSet(), PBR],
  ['tile-512', () => tileSurfaceSet(), PBR],
  ['under-512', () => ({ map: underlaymentTexture() }), ['map']],
];

let total = 0;
for (const [name, make, keys] of jobs) {
  const t0 = Date.now();
  const set = make();
  for (const key of keys) {
    const buf = set[key].image.toBuffer('image/png');
    await writeFile(join(outdir, `${name}-${key}.png`), buf);
    total += buf.length;
    console.log(`  ${name}-${key}.png  ${(buf.length / 1024).toFixed(0)} kB`);
  }
  console.log(`${name} generated in ${((Date.now() - t0) / 1000).toFixed(1)}s`);
}
console.log(`baked → public/textures/house/${TEXTURE_VERSION}/ (${(total / 1024 / 1024).toFixed(1)} MB total)`);
