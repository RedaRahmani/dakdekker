/* ============================================================
   Procedural PBR texture factory for the dakdekker hero house.
   Everything is generated at load time on canvases — zero asset
   downloads, tiny bundle, and full art direction control.
   ============================================================ */
import * as THREE from 'three';

/* ---------- seeded RNG so every visitor sees the same house ---------- */
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return [c, c.getContext('2d', { willReadFrequently: true })];
}

/* ---------- multi-octave value noise (tileable) ---------- */
function noiseGrid(size, cells, rng) {
  const g = new Float32Array((cells + 1) * (cells + 1));
  for (let y = 0; y <= cells; y++) {
    for (let x = 0; x <= cells; x++) {
      // wrap edges for tileability
      const xi = x % cells, yi = y % cells;
      g[y * (cells + 1) + x] = (x === cells || y === cells)
        ? g[yi * (cells + 1) + xi]
        : rng();
    }
  }
  return (u, v) => {
    const fx = (u - Math.floor(u)) * cells, fy = (v - Math.floor(v)) * cells;
    const x0 = Math.floor(fx), y0 = Math.floor(fy);
    const tx = fx - x0, ty = fy - y0;
    const sx = tx * tx * (3 - 2 * tx), sy = ty * ty * (3 - 2 * ty);
    const i = (x, y) => g[y * (cells + 1) + x];
    const a = i(x0, y0), b = i(x0 + 1, y0), c = i(x0, y0 + 1), d = i(x0 + 1, y0 + 1);
    return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
  };
}

export function fbm(rng, octaves = 4, baseCells = 4) {
  const layers = [];
  for (let o = 0; o < octaves; o++) layers.push(noiseGrid(0, baseCells * (1 << o), rng));
  return (u, v) => {
    let s = 0, amp = 1, norm = 0;
    for (let o = 0; o < octaves; o++) { s += layers[o](u, v) * amp; norm += amp; amp *= 0.5; }
    return s / norm;
  };
}

/* ---------- height map -> normal map (Sobel) ---------- */
function heightToNormal(heightData, w, h, strength = 2.0) {
  const [c, ctx] = makeCanvas(w, h);
  const out = ctx.createImageData(w, h);
  const px = (x, y) => heightData[((y + h) % h) * w + ((x + w) % w)];
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const tl = px(x - 1, y - 1), t = px(x, y - 1), tr = px(x + 1, y - 1);
      const l = px(x - 1, y), r = px(x + 1, y);
      const bl = px(x - 1, y + 1), b = px(x, y + 1), br = px(x + 1, y + 1);
      const dx = (tr + 2 * r + br) - (tl + 2 * l + bl);
      const dy = (bl + 2 * b + br) - (tl + 2 * t + tr);
      let nx = -dx * strength, ny = dy * strength, nz = 1;
      const len = Math.sqrt(nx * nx + ny * ny + nz * nz);
      nx /= len; ny /= len; nz /= len;
      const i = (y * w + x) * 4;
      out.data[i] = (nx * 0.5 + 0.5) * 255;
      out.data[i + 1] = (ny * 0.5 + 0.5) * 255;
      out.data[i + 2] = (nz * 0.5 + 0.5) * 255;
      out.data[i + 3] = 255;
    }
  }
  ctx.putImageData(out, 0, 0);
  return c;
}

function texFromCanvas(c, { srgb = false, repeat = true, aniso = 8 } = {}) {
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
  t.anisotropy = aniso;
  t.needsUpdate = true;
  return t;
}

/* ============================================================
   BRICK — waalformaat running bond, 1911-era orange/red blend
   Texture covers `metersW` x `metersH` of wall.
   ============================================================ */
export function brickTextureSet({
  size = 1024,
  metersW = 3.3,
  metersH = 3.3,
  seed = 7,
  palette = null,
  mortar = [158, 148, 132],
  weathering = 0.55,
} = {}) {
  const rng = mulberry32(seed);
  const noise = fbm(mulberry32(seed + 99), 4, 4);
  const grime = fbm(mulberry32(seed + 431), 5, 6);

  // 1911-photo brick blend: deep browned reds, a few dark clinkers, rare pale
  const pal = palette || [
    [152, 72, 46], [140, 64, 40], [128, 56, 36], [162, 84, 54],
    [116, 50, 34], [98, 44, 32], [148, 68, 44], [136, 60, 38],
    [124, 54, 36], [84, 38, 30], [170, 102, 70], [144, 66, 42],
  ];

  const pxPerM = size / metersW;
  const brickL = 0.210 * pxPerM, brickH = 0.050 * pxPerM, joint = 0.011 * pxPerM;
  const courseH = brickH + joint, unitL = brickL + joint;

  const [c, ctx] = makeCanvas(size, size);
  const height = new Float32Array(size * size);

  // mortar base with grain
  ctx.fillStyle = `rgb(${mortar[0]},${mortar[1]},${mortar[2]})`;
  ctx.fillRect(0, 0, size, size);
  const img = ctx.getImageData(0, 0, size, size);
  for (let i = 0; i < size * size; i++) {
    const g = (rng() - 0.5) * 26;
    img.data[i * 4] += g; img.data[i * 4 + 1] += g; img.data[i * 4 + 2] += g;
    height[i] = 0.25 + rng() * 0.08; // recessed mortar
  }
  ctx.putImageData(img, 0, 0);

  const rows = Math.ceil(size / courseH) + 1;
  for (let row = 0; row < rows; row++) {
    const y = row * courseH;
    // keep bond continuous across the tile seam
    const off = (row % 2) * unitL * 0.5;
    const cols = Math.ceil(size / unitL) + 2;
    for (let col = -1; col < cols; col++) {
      const x = col * unitL + off;
      const base = pal[Math.floor(rng() * pal.length)];
      const tone = 0.86 + rng() * 0.3;
      // slight per-brick geometric irregularity
      const dy = (rng() - 0.5) * joint * 0.5;
      const dh = (rng() - 0.5) * joint * 0.4;
      const bx = x + joint, by = y + joint + dy;
      const bw = brickL - joint * 0.15, bh = brickH + dh;

      ctx.fillStyle = `rgb(${(base[0] * tone) | 0},${(base[1] * tone) | 0},${(base[2] * tone) | 0})`;
      ctx.fillRect(bx, by, bw, bh);

      // inner mottle + weathering streaks per brick
      const mot = 3 + ((rng() * 4) | 0);
      for (let m = 0; m < mot; m++) {
        const mx = bx + rng() * bw, my = by + rng() * bh;
        const mr = brickH * (0.2 + rng() * 0.55);
        const dark = rng() < 0.6;
        const a = 0.06 + rng() * 0.14;
        ctx.fillStyle = dark ? `rgba(40,18,12,${a})` : `rgba(235,200,160,${a * 0.8})`;
        ctx.beginPath(); ctx.ellipse(mx, my, mr * (0.8 + rng()), mr * 0.5, rng() * 3.14, 0, 6.283); ctx.fill();
      }
      // burnt header ends occasionally (clinker look)
      if (rng() < 0.08) {
        ctx.fillStyle = `rgba(30,16,20,${0.35 + rng() * 0.3})`;
        ctx.fillRect(bx + (rng() < 0.5 ? 0 : bw * 0.65), by, bw * 0.35, bh);
      }
      // edge shadow line at bottom of brick (mortar shadow)
      ctx.fillStyle = 'rgba(30,20,14,0.28)';
      ctx.fillRect(bx, by + bh - brickH * 0.04, bw, brickH * 0.052);

      // write height: brick raised, slight belly, corners eased
      const hBase = 0.82 + (rng() - 0.5) * 0.18;
      const x0 = Math.max(0, bx | 0), x1 = Math.min(size, (bx + bw) | 0);
      const y0 = Math.max(0, by | 0), y1 = Math.min(size, (by + bh) | 0);
      for (let yy = y0; yy < y1; yy++) {
        for (let xx = x0; xx < x1; xx++) {
          const eu = Math.min(xx - x0, x1 - xx) / (brickH * 0.35);
          const ev = Math.min(yy - y0, y1 - yy) / (brickH * 0.35);
          const ease = Math.min(1, eu) * Math.min(1, ev);
          const n = noise(xx / size * 3, yy / size * 3) * 0.1;
          height[yy * size + xx] = Math.max(height[yy * size + xx], hBase * (0.55 + 0.45 * ease) + n);
        }
      }
    }
  }

  // global weathering wash — rain streaks + grime pooling
  const wImg = ctx.getImageData(0, 0, size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      const g = grime(x / size, y / size);
      const streak = grime(x / size * 6, y / size * 0.6);
      const dark = (g * 0.7 + streak * 0.3 - 0.5) * 46 * weathering;
      wImg.data[i] = Math.max(0, Math.min(255, wImg.data[i] - dark));
      wImg.data[i + 1] = Math.max(0, Math.min(255, wImg.data[i + 1] - dark));
      wImg.data[i + 2] = Math.max(0, Math.min(255, wImg.data[i + 2] - dark * 0.9));
    }
  }
  ctx.putImageData(wImg, 0, 0);

  // roughness: mortar rough, bricks vary
  const [rc, rctx] = makeCanvas(size, size);
  const rImg = rctx.createImageData(size, size);
  for (let i = 0; i < size * size; i++) {
    const hgt = height[i];
    const r = hgt < 0.45 ? 235 : 190 + (noise((i % size) / size * 5, ((i / size) | 0) / size * 5) - 0.5) * 70;
    rImg.data[i * 4] = r; rImg.data[i * 4 + 1] = r; rImg.data[i * 4 + 2] = r; rImg.data[i * 4 + 3] = 255;
  }
  rctx.putImageData(rImg, 0, 0);

  const normalC = heightToNormal(height, size, size, 3.4);

  return {
    map: texFromCanvas(c, { srgb: true }),
    normalMap: texFromCanvas(normalC),
    roughnessMap: texFromCanvas(rc),
    metersW, metersH,
  };
}

/* ============================================================
   Dark tar/plinth brick (bottom band of the facade)
   ============================================================ */
export function plinthTextureSet(opts = {}) {
  return brickTextureSet({
    size: 512, metersW: 2.2, metersH: 2.2, seed: 41,
    palette: [
      [58, 48, 46], [52, 44, 44], [66, 52, 48], [47, 40, 40],
      [72, 58, 50], [58, 48, 46], [40, 34, 36],
    ],
    mortar: [96, 90, 84],
    weathering: 0.7,
    ...opts,
  });
}

/* ============================================================
   Roof tile micro-surface (shared by all instanced tiles)
   ============================================================ */
export function tileSurfaceSet({ size = 512, seed = 23 } = {}) {
  const rng = mulberry32(seed);
  const noise = fbm(mulberry32(seed + 5), 5, 6);
  const [c, ctx] = makeCanvas(size, size);
  const img = ctx.createImageData(size, size);
  const rough = ctx.createImageData(size, size);
  const height = new Float32Array(size * size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = y * size + x;
      const n = noise(x / size, y / size);
      const speck = rng() < 0.02 ? rng() * 0.5 : 0;
      // albedo is near-white; real colour comes from instanceColor
      const v = 225 + (n - 0.5) * 46 - speck * 70;
      img.data[i * 4] = v; img.data[i * 4 + 1] = v * 0.985; img.data[i * 4 + 2] = v * 0.97; img.data[i * 4 + 3] = 255;
      const r = 205 + (n - 0.5) * 60 + speck * 50;
      rough.data[i * 4] = rough.data[i * 4 + 1] = rough.data[i * 4 + 2] = r;
      rough.data[i * 4 + 3] = 255;
      height[i] = n * 0.5 + speck;
    }
  }
  ctx.putImageData(img, 0, 0);
  const [rc, rctx] = makeCanvas(size, size);
  rctx.putImageData(rough, 0, 0);
  const normalC = heightToNormal(height, size, size, 0.9);
  return {
    map: texFromCanvas(c, { srgb: true }),
    roughnessMap: texFromCanvas(rc),
    normalMap: texFromCanvas(normalC),
  };
}

/* ============================================================
   Roofing underlayment (dark felt + batten look, pre-tile stage)
   ============================================================ */
export function underlaymentTexture({ size = 512, seed = 77 } = {}) {
  const rng = mulberry32(seed);
  const noise = fbm(mulberry32(seed + 3), 4, 8);
  const [c, ctx] = makeCanvas(size, size);
  ctx.fillStyle = '#20242a';
  ctx.fillRect(0, 0, size, size);
  const img = ctx.getImageData(0, 0, size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      const n = (noise(x / size * 3, y / size * 3) - 0.5) * 22 + (rng() - 0.5) * 10;
      img.data[i] += n; img.data[i + 1] += n; img.data[i + 2] += n + 3;
    }
  }
  ctx.putImageData(img, 0, 0);
  // horizontal batten strips (spruce)
  const batH = size * 0.028;
  const step = size / 9;
  for (let y = step * 0.5; y < size; y += step) {
    const grad = ctx.createLinearGradient(0, y, 0, y + batH);
    grad.addColorStop(0, '#a8845c'); grad.addColorStop(0.5, '#96754e'); grad.addColorStop(1, '#7c6040');
    ctx.fillStyle = grad;
    ctx.fillRect(0, y, size, batH);
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.fillRect(0, y + batH, size, size * 0.0025);
    for (let g = 0; g < 40; g++) {
      ctx.fillStyle = `rgba(60,40,20,${0.05 + rng() * 0.1})`;
      ctx.fillRect(rng() * size, y + rng() * batH, size * (0.02 + rng() * 0.06), Math.max(1, size / 1024));
    }
  }
  return texFromCanvas(c, { srgb: true });
}

/* ============================================================
   Window interior — dark room with faint depth cues
   ============================================================ */
export function interiorTexture({ warm = false, seed = 3 } = {}) {
  const rng = mulberry32(seed);
  const [c, ctx] = makeCanvas(256, 256);
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  if (warm) {
    g.addColorStop(0, '#241a12'); g.addColorStop(0.5, '#3a2817'); g.addColorStop(1, '#191008');
  } else {
    g.addColorStop(0, '#12161c'); g.addColorStop(0.5, '#1c2229'); g.addColorStop(1, '#0c0f13');
  }
  ctx.fillStyle = g; ctx.fillRect(0, 0, 256, 256);
  // faint curtain folds
  for (let i = 0; i < 7; i++) {
    const x = 10 + rng() * 236;
    ctx.fillStyle = `rgba(255,250,240,${0.02 + rng() * 0.05})`;
    ctx.fillRect(x, 0, 4 + rng() * 10, 256);
  }
  return texFromCanvas(c, { srgb: true, repeat: false });
}

/* ============================================================
   Gable inscription — dark headers spelling the anno text
   ============================================================ */
export function inscriptionTexture(text = 'ANNO 1911', { w = 512, h = 128 } = {}) {
  const [c, ctx] = makeCanvas(w, h);
  ctx.clearRect(0, 0, w, h);
  ctx.font = `700 ${h * 0.52}px Georgia, serif`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  // stamp the glyphs out of small brick-header rectangles
  const [m, mctx] = makeCanvas(w, h);
  mctx.font = ctx.font; mctx.textAlign = 'center'; mctx.textBaseline = 'middle';
  mctx.fillStyle = '#fff'; mctx.fillText(text, w / 2, h / 2);
  const mask = mctx.getImageData(0, 0, w, h).data;
  const bw = 9, bh = 7;
  const rng = mulberry32(1911);
  for (let y = 0; y < h; y += bh + 2) {
    for (let x = 0; x < w; x += bw + 2) {
      const cx = Math.min(w - 1, x + bw / 2) | 0, cy = Math.min(h - 1, y + bh / 2) | 0;
      if (mask[(cy * w + cx) * 4 + 3] > 100) {
        const t = 0.75 + rng() * 0.25;
        ctx.fillStyle = `rgba(${30 * t | 0},${20 * t | 0},${22 * t | 0},0.92)`;
        ctx.fillRect(x + (rng() - 0.5) * 2, y + (rng() - 0.5) * 2, bw, bh);
      }
    }
  }
  const t = texFromCanvas(c, { srgb: true, repeat: false });
  return t;
}

/* ============================================================
   Soft sprites — dust puff + ground AO blob
   ============================================================ */
export function dustTexture() {
  const [c, ctx] = makeCanvas(128, 128);
  const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
  g.addColorStop(0, 'rgba(214,205,192,0.85)');
  g.addColorStop(0.4, 'rgba(206,196,182,0.42)');
  g.addColorStop(1, 'rgba(200,190,176,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 128);
  return texFromCanvas(c, { repeat: false });
}

export function aoBlobTexture() {
  const [c, ctx] = makeCanvas(512, 512);
  const g = ctx.createRadialGradient(256, 256, 30, 256, 256, 250);
  g.addColorStop(0, 'rgba(10,8,8,0.85)');
  g.addColorStop(0.55, 'rgba(10,8,8,0.38)');
  g.addColorStop(1, 'rgba(10,8,8,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 512, 512);
  return texFromCanvas(c, { repeat: false });
}

/* ============================================================
   Texture cache — every set above is deterministic (seeded), so
   it never has to be computed twice. Three tiers, fastest first:

     1. static bake:   /public/textures/house/<TEXTURE_VERSION>/
                       (run `npm run bake:textures` once locally)
     2. Cache Storage: baked per-browser on the first procedural
                       run, restored near-instantly on reloads
     3. procedural:    the generators above (last resort)

   ┌──────────────────────────────────────────────────────────┐
   │  BUMP TEXTURE_VERSION WHENEVER ANY GENERATOR ABOVE        │
   │  CHANGES ITS OUTPUT. It namespaces BOTH the Cache Storage │
   │  bucket AND the /public/textures/house/<v>/ bake dir      │
   │  (re-run `npm run bake:textures` after bumping).          │
   └──────────────────────────────────────────────────────────┘
   ============================================================ */
export const TEXTURE_VERSION = 'v1';
const TEX_CACHE_PREFIX = 'dakdekker-tex-';
const TEX_CACHE = `${TEX_CACHE_PREFIX}${TEXTURE_VERSION}`;
const IS_DEV = typeof process !== 'undefined' && process.env?.NODE_ENV !== 'production';

const cacheUrl = (name, key) => `/__dakdekker-tex/${name}/${key}.png`;
export const staticTexUrl = (name, key) => `/textures/house/${TEXTURE_VERSION}/${name}-${key}.png`;

/* delete Cache Storage buckets left behind by older TEXTURE_VERSIONs */
let evictionStarted = false;
function evictStaleCaches() {
  if (evictionStarted || typeof caches === 'undefined') return;
  evictionStarted = true;
  caches.keys().then((names) => Promise.all(
    names
      .filter((n) => n.startsWith(TEX_CACHE_PREFIX) && n !== TEX_CACHE)
      .map((n) => caches.delete(n)),
  )).catch(() => {});
}

async function blobFromStatic(name, key) {
  try {
    const res = await fetch(staticTexUrl(name, key));
    if (!res.ok) return null;
    // dev servers answer missing files with an HTML 404 page sometimes
    const blob = await res.blob();
    return blob.type.startsWith('image/') ? blob : null;
  } catch { return null; }
}

async function blobFromCacheStorage(name, key) {
  try {
    if (typeof caches === 'undefined') return null;
    const cache = await caches.open(TEX_CACHE);
    const hit = await cache.match(cacheUrl(name, key));
    return hit ? await hit.blob() : null;
  } catch { return null; }
}

export async function restoreTextureSet(name, keys) {
  evictStaleCaches();
  try {
    const images = await Promise.all(keys.map(async (key) => {
      const blob = (await blobFromStatic(name, key)) ?? (await blobFromCacheStorage(name, key));
      if (!blob) return null;
      const bmp = await createImageBitmap(blob, {
        premultiplyAlpha: 'none', colorSpaceConversion: 'none',
      });
      // draw back onto a canvas so the texture behaves exactly like a
      // freshly generated one (flipY, colour space, mip generation)
      const [c, ctx] = makeCanvas(bmp.width, bmp.height);
      ctx.drawImage(bmp, 0, 0);
      bmp.close();
      return c;
    }));
    if (images.some((c) => !c)) return null;
    const set = {};
    keys.forEach((key, i) => { set[key] = texFromCanvas(images[i], { srgb: key === 'map' }); });
    if (IS_DEV) devAssertTextureParity(name, set);
    return set;
  } catch {
    return null; // no fetch/Cache Storage (private mode…): regenerate
  }
}

export function persistTextureSet(name, set, keys) {
  evictStaleCaches();
  try {
    if (typeof caches === 'undefined') return;
    // fire-and-forget, deferred to idle time so PNG encoding never
    // competes with the assembly animation
    const idle = typeof requestIdleCallback === 'function'
      ? (fn) => requestIdleCallback(fn, { timeout: 6000 })
      : (fn) => setTimeout(fn, 3000);
    idle(async () => {
      try {
        const blobs = await Promise.all(keys.map((key) =>
          new Promise((resolve) => set[key].image.toBlob(resolve, 'image/png'))));
        if (blobs.some((b) => !b)) return;
        const cache = await caches.open(TEX_CACHE);
        await Promise.all(keys.map((key, i) => cache.put(
          cacheUrl(name, key),
          new Response(blobs[i], { headers: { 'content-type': 'image/png' } })
        )));
      } catch { /* cache quota/permission issues are non-fatal */ }
    });
  } catch { /* non-fatal */ }
}

/* dev-only: a restored texture must be indistinguishable from a generated
   one on every sampling-relevant property. Compares against a reference
   texture created through the exact generation path (texFromCanvas). */
function devAssertTextureParity(name, set) {
  const PROPS = ['flipY', 'colorSpace', 'wrapS', 'wrapT', 'anisotropy', 'generateMipmaps', 'needsUpdate'];
  const [ref2] = makeCanvas(2, 2);
  for (const [key, tex] of Object.entries(set)) {
    if (!tex?.isTexture) continue;
    const ref = texFromCanvas(ref2, { srgb: key === 'map' });
    for (const p of PROPS) {
      if (tex[p] !== ref[p]) {
        console.warn(`[textures] parity FAIL — restored ${name}.${key}.${p} = ${tex[p]}, generated = ${ref[p]}`);
      }
    }
    ref.dispose();
  }
}

/* ============================================================
   Environment — hand-built dusk-clear sky rendered to PMREM
   (gives glass/zinc/tiles believable HDR reflections)
   ============================================================ */
export function buildEnvironment(renderer) {
  const scene = new THREE.Scene();

  const skyGeo = new THREE.SphereGeometry(50, 32, 24);
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    uniforms: { },
    vertexShader: /* glsl */`
      varying vec3 vDir;
      void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }
    `,
    fragmentShader: /* glsl */`
      varying vec3 vDir;
      void main(){
        float h = clamp(vDir.y, -1.0, 1.0);
        // zenith blue -> horizon warm haze -> soft ground bounce
        vec3 zen = vec3(0.20, 0.34, 0.55);
        vec3 hor = vec3(0.95, 0.83, 0.66);
        vec3 gnd = vec3(0.30, 0.27, 0.23);
        vec3 col = h > 0.0 ? mix(hor, zen, pow(h, 0.55)) : mix(hor, gnd, pow(-h, 0.5));
        // sun glow (matches key light azimuth)
        vec3 sunDir = normalize(vec3(-0.55, 0.52, 0.65));
        float s = max(dot(vDir, sunDir), 0.0);
        col += vec3(1.0, 0.86, 0.62) * (pow(s, 220.0) * 26.0 + pow(s, 8.0) * 0.55);
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  scene.add(new THREE.Mesh(skyGeo, skyMat));

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envRT = pmrem.fromScene(scene, 0.04);
  pmrem.dispose();
  skyGeo.dispose(); skyMat.dispose();
  return envRT.texture;
}
