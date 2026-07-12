/* ============================================================
   DAKDEKKER HERO — photorealistic self-assembling brick house
   with the roof as the star of the show.

   - Transparent canvas (drop onto any site background)
   - ~2,300 individually instanced clay pan tiles that cascade
     into place, ridge caps, zinc valleys & gutters, Velux,
     chimney — the full roofer's bill of materials
   - GSAP master timeline + keyframed cinematic camera
   - Deterministic: seek(t) renders the exact same frame

   createHouseScene({ container }) -> Promise<api|null>
   (async: the scene is built in slices with yields to the browser
    so the page keeps painting; shaders/textures are prewarmed so
    the assembly animation never hitches on first-use compiles)
   ============================================================ */
import * as THREE from 'three';
import { gsap } from 'gsap';
import {
  brickTextureSet, plinthTextureSet, tileSurfaceSet, underlaymentTexture,
  interiorTexture, inscriptionTexture, dustTexture, aoBlobTexture,
  buildEnvironment, mulberry32, restoreTextureSet, persistTextureSet,
} from './textures.js';
import {
  makePanTileGeometry, makeRidgeCapGeometry, makeWindow, makeVelux,
  makeGutter, makeDownspout, makeChimney, makeFlue, makeDentilBand,
  makeBrickArch,
} from './parts.js';

/* ---------------- architectural constants (meters) ---------------- */
const PITCH = THREE.MathUtils.degToRad(48);
const TAN = Math.tan(PITCH), SIN = Math.sin(PITCH), COS = Math.cos(PITCH);

const HW = 6.4;            // half width of main block (x)
const HD = 4.5;            // half depth (z)
const EAVES = 3.72;        // wall top at eaves
const RIDGE = EAVES + HD * TAN;         // 8.72
const OH = 0.38;           // eaves overhang (horizontal)
const RAKE = 0.20;         // gable rake overhang
const EDGE_Z = HD + OH;    // 4.88 roof edge
const EDGE_Y = EAVES - OH * TAN;        // 3.30
const SLOPE_LEN = EDGE_Z / COS;         // 7.29
const ROOF_HW = HW + RAKE; // 6.6

// centre "anno 1911" wall dormer
const D1 = { xc: -1.6, wallHalf: 1.7, hw: 1.95, hR: 7.35, proudZ: 4.75 };
D1.eavesY = D1.hR - D1.hw * TAN;                   // 5.18
D1.deathZ = (RIDGE - D1.hR) / TAN;                 // 1.23
D1.frontZ = D1.proudZ + 0.30;                      // ridge/roof front edge 5.05
// right two-storey cross gable
const D2 = { xc: 4.15, wallHalf: 2.25, hw: 2.5, hR: 8.15, proudZ: 4.5 };
D2.eavesY = D2.hR - D2.hw * TAN;                   // 5.37
D2.deathZ = (RIDGE - D2.hR) / TAN;                 // 0.513
D2.frontZ = D2.proudZ + 0.30;                      // 4.8

const TILE_W = 0.30, TILE_P = 0.345;   // coursing: width / row pitch

/* ================================================================ */
export async function createHouseScene({ container, quality = 'high', autoplay = true, assemblySeconds = null, cameraDistance = 1, aborted = null, debug = false } = {}) {
  const rng = mulberry32(1911);

  /* ---------------- renderer / scene / camera ---------------- */
  const renderer = new THREE.WebGLRenderer({
    antialias: true, alpha: true, premultipliedAlpha: true,
    powerPreference: 'high-performance',
  });
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, quality === 'high' ? 2 : 1.5));
  container.appendChild(renderer.domElement);
  renderer.domElement.style.cssText = 'display:block;width:100%;height:100%;';

  const scene = new THREE.Scene();
  scene.environment = buildEnvironment(renderer);

  const camera = new THREE.PerspectiveCamera(33, 16 / 9, 0.1, 200);

  /* ---------------- cooperative loading ----------------
     The procedural build is CPU-heavy; yielding between phases keeps the
     page painting (loader animations, scrolling) instead of freezing it,
     and lets a host component abort a build it no longer needs. */
  const freeAll = () => {
    scene.traverse((o) => {
      if (o.isMesh || o.isSprite) {
        o.geometry?.dispose?.();
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        mats.forEach((m) => { if (!m) return; for (const k in m) { if (m[k]?.isTexture) m[k].dispose(); } m.dispose?.(); });
      }
    });
    scene.environment?.dispose?.();
    renderer.dispose();
    renderer.domElement.remove();
  };
  const yieldFrame = () => new Promise((resolve) => {
    // rAF lets a paint happen first; the timeout fallback covers hidden tabs
    const id = setTimeout(resolve, 80);
    requestAnimationFrame(() => { clearTimeout(id); setTimeout(resolve, 0); });
  });
  async function breathe() {
    await yieldFrame();
    if (!aborted?.()) return false;
    freeAll();
    return true;
  }

  /* ---------------- lights ---------------- */
  const sun = new THREE.DirectionalLight(0xffe9c8, 3.0);
  sun.position.set(-13, 15, 16);
  sun.castShadow = true;
  const smap = quality === 'high' ? 2048 : 1024;
  sun.shadow.mapSize.set(smap, smap);
  sun.shadow.camera.left = -12; sun.shadow.camera.right = 12;
  sun.shadow.camera.top = 13; sun.shadow.camera.bottom = -6;
  sun.shadow.camera.near = 2; sun.shadow.camera.far = 60;
  sun.shadow.bias = -0.00018;
  sun.shadow.normalBias = 0.025;
  sun.shadow.radius = 5;
  scene.add(sun, sun.target);

  const hemi = new THREE.HemisphereLight(0xbdd2e8, 0x8a7a66, 0.72);
  scene.add(hemi);
  const rim = new THREE.DirectionalLight(0xcfe0f2, 0.95);
  rim.position.set(14, 9, -14);
  scene.add(rim);

  /* ---------------- materials ----------------
     Each heavy set is restored from the browser texture cache when
     possible (near-instant reloads) and only generated on a miss. */
  const PBR_KEYS = ['map', 'normalMap', 'roughnessMap'];
  if (await breathe()) return null;
  const brickSize = quality === 'high' ? 1024 : 512;
  let brick = await restoreTextureSet(`brick-${brickSize}`, PBR_KEYS);
  if (brick) {
    brick.metersW = 3.3; brick.metersH = 3.3; // matches brickTextureSet defaults
  } else {
    brick = brickTextureSet({ seed: 7, size: brickSize });
    persistTextureSet(`brick-${brickSize}`, brick, PBR_KEYS);
    if (await breathe()) return null; // generation blocked a while: let a paint through
  }
  const brickScale = 1 / brick.metersW;
  /* a small pool of offset variants shared by every brick surface: the six
     walls still get six distinct bonds, but arches/chimney reuse them, so
     the GPU uploads 6 texture sets instead of one per wall/arch (~23) */
  const brickPool = [];
  let brickPoolNext = 0;
  function brickMatFor() {
    const ox = rng(), oy = rng(); // always consume: keeps the scene's rng sequence stable
    if (brickPool.length < 6) {
      const map = brick.map.clone(); const nor = brick.normalMap.clone(); const rgh = brick.roughnessMap.clone();
      for (const t of [map, nor, rgh]) { t.repeat.set(brickScale, brickScale); t.offset.set(ox, oy); t.needsUpdate = true; }
      const m = new THREE.MeshStandardMaterial({
        map, normalMap: nor, roughnessMap: rgh,
        normalScale: new THREE.Vector2(0.9, 0.9),
        roughness: 1.0, metalness: 0.0, envMapIntensity: 0.5,
      });
      brickPool.push(m);
      return m;
    }
    return brickPool[brickPoolNext++ % brickPool.length];
  }
  let plinthTex = await restoreTextureSet('plinth-512', PBR_KEYS);
  if (!plinthTex) {
    plinthTex = plinthTextureSet();
    persistTextureSet('plinth-512', plinthTex, PBR_KEYS);
  }
  const plinthMat = new THREE.MeshStandardMaterial({
    map: plinthTex.map, normalMap: plinthTex.normalMap, roughnessMap: plinthTex.roughnessMap,
    roughness: 1, envMapIntensity: 0.35,
  });
  plinthTex.map.repeat.set(1 / 2.2, 1 / 2.2);
  plinthTex.normalMap.repeat.set(1 / 2.2, 1 / 2.2);
  plinthTex.roughnessMap.repeat.set(1 / 2.2, 1 / 2.2);

  let tileSurf = await restoreTextureSet('tile-512', PBR_KEYS);
  if (!tileSurf) {
    tileSurf = tileSurfaceSet();
    persistTextureSet('tile-512', tileSurf, PBR_KEYS);
  }
  const tileMat = new THREE.MeshStandardMaterial({
    map: tileSurf.map, normalMap: tileSurf.normalMap, roughnessMap: tileSurf.roughnessMap,
    roughness: 0.82, metalness: 0.0, envMapIntensity: 0.42,
    normalScale: new THREE.Vector2(0.5, 0.5),
  });
  const ridgeMat = tileMat.clone();

  let underSet = await restoreTextureSet('under-512', ['map']);
  if (!underSet) {
    underSet = { map: underlaymentTexture() };
    persistTextureSet('under-512', underSet, ['map']);
  }
  const underTex = underSet.map;
  underTex.repeat.set(1 / 3, 1 / 3);
  const underMat = new THREE.MeshStandardMaterial({ map: underTex, roughness: 0.95, envMapIntensity: 0.25 });

  const frameMat = new THREE.MeshStandardMaterial({ color: 0xf5f2ea, roughness: 0.42, envMapIntensity: 0.7 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x4a565f, metalness: 1.0, roughness: 0.06, envMapIntensity: 1.9 });
  const veluxGlassMat = new THREE.MeshStandardMaterial({ color: 0x2c363e, metalness: 1.0, roughness: 0.04, envMapIntensity: 1.7 });
  const veluxFrameMat = new THREE.MeshStandardMaterial({ color: 0x2e3134, roughness: 0.5, metalness: 0.25 });
  const revealMat = new THREE.MeshStandardMaterial({ color: 0x8d857a, roughness: 0.95 });
  const sillMat = new THREE.MeshStandardMaterial({ color: 0xcdc6b6, roughness: 0.85, envMapIntensity: 0.35 });
  const interiorMatCool = new THREE.MeshBasicMaterial({ map: interiorTexture({ seed: 3 }) });
  const interiorMatWarm = new THREE.MeshBasicMaterial({ map: interiorTexture({ warm: true, seed: 8 }) });
  const zincMat = new THREE.MeshStandardMaterial({ color: 0x878e94, metalness: 0.88, roughness: 0.42, envMapIntensity: 0.9 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xc9cdd2, metalness: 1.0, roughness: 0.22, envMapIntensity: 1.3 });
  const fasciaMat = new THREE.MeshStandardMaterial({ color: 0x3a332e, roughness: 0.7, envMapIntensity: 0.3 });
  const soffitMat = new THREE.MeshStandardMaterial({ color: 0x2c2723, roughness: 0.95 });
  const capMat = new THREE.MeshStandardMaterial({ color: 0xbdb7aa, roughness: 0.85 });
  const potMat = new THREE.MeshStandardMaterial({ color: 0x63311c, roughness: 1.0, envMapIntensity: 0.2 });
  const dentilMat = new THREE.MeshStandardMaterial({ color: 0x5e3c2c, roughness: 0.9 });
  if (await breathe()) return null;

  /* ---------------- house root + assembly registry ---------------- */
  const house = new THREE.Group();
  scene.add(house);
  const parts = [];   // { obj, t0, dur, from:{pos,rotAxis,rotAngle}, ease, squash, dust }

  function register(obj, opts) {
    house.add(obj);
    obj.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    parts.push({ obj, ...opts });
    return obj;
  }

  /* meter-space UVs for a box (texture.repeat = 1/metersPerTexture does the scaling) */
  function worldUVBox(geo, sx, sy, sz) {
    const uv = geo.attributes.uv;
    const dims = [[sz, sy], [sz, sy], [sx, sz], [sx, sz], [sx, sy], [sx, sy]];
    for (let i = 0; i < uv.count; i++) {
      const f = Math.floor(i / 4);
      uv.setXY(i, uv.getX(i) * dims[f][0], uv.getY(i) * dims[f][1]);
    }
    uv.needsUpdate = true;
    return geo;
  }

  /* wall builder: extruded shape with REAL window openings (arched tops).
     Local origin: bottom-center of wall, front face at local z=0, body behind. */
  function buildWall({ width, hEaves, hPeak = null, peakX = 0, depth, openings = [] }) {
    const s = new THREE.Shape();
    s.moveTo(-width / 2, 0); s.lineTo(width / 2, 0); s.lineTo(width / 2, hEaves);
    if (hPeak != null) s.lineTo(peakX, hPeak);
    s.lineTo(-width / 2, hEaves); s.closePath();
    for (const o of openings) {
      const p = new THREE.Path();
      const x0 = o.x - o.w / 2, x1 = o.x + o.w / 2, y0 = o.y - o.h / 2, y1 = o.y + o.h / 2;
      p.moveTo(x0, y0); p.lineTo(x1, y0); p.lineTo(x1, y1);
      if (o.arch) p.quadraticCurveTo(o.x, y1 + o.arch * 2, x0, y1); else p.lineTo(x0, y1);
      p.closePath();
      s.holes.push(p);
    }
    const geo = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false });
    geo.translate(0, 0, -depth);
    return new THREE.Mesh(geo, brickMatFor());
  }

  /* ================= FOUNDATION ================= */
  const foundation = new THREE.Group();
  {
    const base = new THREE.Mesh(worldUVBox(new THREE.BoxGeometry(2 * HW + 0.16, 0.62, 2 * HD + 0.16), 13, 0.62, 9.2, 2.2), plinthMat);
    base.position.y = 0.31;
    const dormerBase = new THREE.Mesh(worldUVBox(new THREE.BoxGeometry(D1.wallHalf * 2 + 0.1, 0.62, 0.5), 3.5, 0.62, 0.5, 2.2), plinthMat);
    dormerBase.position.set(D1.xc, 0.31, D1.proudZ - 0.2);
    foundation.add(base, dormerBase);
  }
  register(foundation, {
    t0: 0.15, dur: 1.05, ease: 'power4.out', squash: 0.988,
    from: { pos: new THREE.Vector3(0, -4.5, 0) },
    dust: { p: new THREE.Vector3(0, 0.15, HD + 0.4), big: true },
    impulse: 0.05,
  });

  /* ================= WALLS (with real window openings) ================= */
  const W_TH = 0.32, BASE_Y = 0.55;
  const GY = 1.72 - BASE_Y;      // ground-floor window centre (wall-local)
  const OP = (x, y, w, h, arch = 0.13) => ({ x, y, w: w + 0.05, h: h + 0.04, arch });

  // front wall: -6.4 .. 1.9 (left of the right gable volume)
  {
    const len = (D2.xc - D2.wallHalf) - (-HW);
    const cx = -HW + len / 2;
    const w = buildWall({
      width: len, hEaves: EAVES - BASE_Y, depth: W_TH,
      openings: [
        OP(-5.45 - cx, GY, 1.05, 1.78),
        OP(-4.25 - cx, GY, 1.05, 1.78),
        OP(1.0 - cx, GY, 1.0, 1.78),
      ],
    });
    w.position.set(cx, BASE_Y, HD);
    register(w, {
      t0: 1.0, dur: 1.15, ease: 'power4.out', squash: 0.99,
      from: { pos: new THREE.Vector3(0, 0.4, 9), rotAxis: new THREE.Vector3(1, 0, 0), rotAngle: -0.06 },
      dust: { p: new THREE.Vector3(-2.2, 0.7, HD + 0.2) },
    });
  }
  // back wall
  {
    const w = buildWall({
      width: 2 * HW, hEaves: EAVES - BASE_Y, depth: W_TH,
      openings: [-4.6, -1.4, 1.6].map((x) => OP(-x, GY, 1.05, 1.7)),
    });
    w.rotation.y = Math.PI;
    w.position.set(0, BASE_Y, -HD);
    register(w, {
      t0: 0.85, dur: 1.15, ease: 'power4.out', squash: 0.99,
      from: { pos: new THREE.Vector3(0, 0.4, -9) },
    });
  }
  // main gable end walls (west + east)
  for (const side of [-1, 1]) {
    const w = buildWall({
      width: 2 * HD, hEaves: EAVES - BASE_Y, hPeak: RIDGE - 0.14 - BASE_Y, depth: W_TH,
      openings: side < 0 ? [
        OP(1.7, GY, 1.0, 1.7),
        OP(-1.7, GY, 1.0, 1.7),
        OP(0, 5.4 - BASE_Y, 0.6, 0.95, 0.1),
      ] : [],
    });
    w.rotation.y = side < 0 ? -Math.PI / 2 : Math.PI / 2;
    w.position.set(side * HW, BASE_Y, 0);
    register(w, {
      t0: side < 0 ? 0.7 : 1.25, dur: 1.2, ease: 'power4.out', squash: 0.99,
      from: { pos: new THREE.Vector3(side * 10, 1.2, 0), rotAxis: new THREE.Vector3(0, 0, 1), rotAngle: side * 0.05 },
      dust: { p: new THREE.Vector3(side * (HW + 0.2), 0.7, 2.5) },
    });
  }
  // right cross-gable volume (two storeys + gable)
  {
    const g = new THREE.Group();
    const front = buildWall({
      width: D2.wallHalf * 2 - 0.02, hEaves: D2.eavesY + 0.13 - BASE_Y, hPeak: D2.hR - 0.12 - BASE_Y, depth: 2.6,
      openings: [
        OP(-1.05, GY, 1.02, 1.78), OP(1.05, GY, 1.02, 1.78),
        OP(-1.05, 4.12 - BASE_Y, 0.95, 1.58), OP(1.05, 4.12 - BASE_Y, 0.95, 1.58),
        OP(-0.55, 6.35 - BASE_Y, 0.58, 1.05, 0.1), OP(0.55, 6.35 - BASE_Y, 0.58, 1.05, 0.1),
      ],
    });
    front.position.set(D2.xc, BASE_Y, D2.proudZ);
    g.add(front);
    register(g, {
      t0: 1.45, dur: 1.25, ease: 'power4.out', squash: 0.992,
      from: { pos: new THREE.Vector3(8.5, 1.8, 2.5), rotAxis: new THREE.Vector3(0, 1, 0), rotAngle: 0.08 },
      dust: { p: new THREE.Vector3(D2.xc, 0.7, HD + 0.25), big: true },
      impulse: 0.045,
    });
  }
  // centre "anno 1911" wall dormer
  {
    const g = new THREE.Group();
    const front = buildWall({
      width: D1.wallHalf * 2, hEaves: D1.eavesY + 0.1 - BASE_Y, hPeak: D1.hR - 0.1 - BASE_Y, depth: 0.9,
      openings: [
        OP(0, GY, 1.0, 1.78),
        OP(-0.52, 3.95 - BASE_Y, 0.72, 1.42), OP(0.52, 3.95 - BASE_Y, 0.72, 1.42),
      ],
    });
    front.position.set(D1.xc, BASE_Y, D1.proudZ);
    g.add(front);
    const inscription = new THREE.Mesh(
      new THREE.PlaneGeometry(2.2, 0.55),
      new THREE.MeshStandardMaterial({ map: inscriptionTexture('H.W. 1911'), transparent: true, roughness: 0.95, polygonOffset: true, polygonOffsetFactor: -2 })
    );
    inscription.position.set(D1.xc, 6.05, D1.proudZ + 0.008);
    g.add(inscription);
    register(g, {
      t0: 1.7, dur: 1.2, ease: 'power4.out', squash: 0.992,
      from: { pos: new THREE.Vector3(-1.5, 7.5, 6), rotAxis: new THREE.Vector3(1, 0, 0), rotAngle: 0.1 },
      dust: { p: new THREE.Vector3(D1.xc, 0.8, D1.proudZ + 0.1) },
    });
  }
  // dentil bands (decorative dogtooth between floors) — ride on their walls
  {
    const bands = new THREE.Group();
    const b1 = makeDentilBand((D2.xc - D2.wallHalf) + HW - 0.3, { mat: dentilMat });
    b1.position.set((-HW + D2.xc - D2.wallHalf) / 2, 2.98, HD + 0.02);
    const b2 = makeDentilBand(D2.wallHalf * 2 - 0.3, { mat: dentilMat });
    b2.position.set(D2.xc, 2.98, D2.proudZ + 0.02);
    const b3 = makeDentilBand(D2.wallHalf * 2 - 0.3, { mat: dentilMat });
    b3.position.set(D2.xc, 5.05, D2.proudZ + 0.02);
    const b4 = makeDentilBand(D1.wallHalf * 2 - 0.2, { mat: dentilMat });
    b4.position.set(D1.xc, 2.98, D1.proudZ + 0.02);
    bands.add(b1, b2, b3, b4);
    register(bands, {
      t0: 2.5, dur: 0.7, ease: 'back.out(1.4)',
      from: { pos: new THREE.Vector3(0, 0, 1.6) }, fade: true,
    });
  }

  /* ================= WINDOWS ================= */
  const winDefs = [];
  const mkWin = (o) => makeWindow({
    frameMat, glassMat, revealMat, sillMat, interiorMat: rng() < 0.3 ? interiorMatWarm : interiorMatCool,
    archMat: brickMatFor(), ...o,
  });
  // front wall ground floor
  for (const x of [-5.45, -4.25]) winDefs.push({ w: 1.05, h: 1.78, pos: [x, 1.72, HD], ry: 0 });
  winDefs.push({ w: 1.0, h: 1.78, pos: [1.0, 1.72, HD], ry: 0 });
  // centre dormer: ground + pair
  winDefs.push({ w: 1.0, h: 1.78, pos: [D1.xc, 1.72, D1.proudZ], ry: 0 });
  winDefs.push({ w: 0.72, h: 1.42, pos: [D1.xc - 0.52, 3.95, D1.proudZ], ry: 0 });
  winDefs.push({ w: 0.72, h: 1.42, pos: [D1.xc + 0.52, 3.95, D1.proudZ], ry: 0 });
  // right gable: 2 ground, 2 first, 2 attic
  for (const dx of [-1.05, 1.05]) winDefs.push({ w: 1.02, h: 1.78, pos: [D2.xc + dx, 1.72, D2.proudZ], ry: 0 });
  for (const dx of [-1.05, 1.05]) winDefs.push({ w: 0.95, h: 1.58, pos: [D2.xc + dx, 4.12, D2.proudZ], ry: 0 });
  for (const dx of [-0.55, 0.55]) winDefs.push({ w: 0.58, h: 1.05, pos: [D2.xc + dx, 6.35, D2.proudZ], ry: 0, barsUpper: 2, archRise: 0.1 });
  // west gable end
  for (const z of [1.7, -1.7]) winDefs.push({ w: 1.0, h: 1.7, pos: [-HW, 1.72, z], ry: -Math.PI / 2 });
  winDefs.push({ w: 0.6, h: 0.95, pos: [-HW, 5.4, 0], ry: -Math.PI / 2, barsUpper: 2, archRise: 0.1 });
  // back wall
  for (const x of [-4.6, -1.4, 1.6]) winDefs.push({ w: 1.05, h: 1.7, pos: [x, 1.72, -HD], ry: Math.PI });

  winDefs.forEach((d, i) => {
    const win = mkWin(d);
    win.position.set(...d.pos);
    win.rotation.y = d.ry || 0;
    const outDir = new THREE.Vector3(0, 0, 1).applyEuler(new THREE.Euler(0, d.ry || 0, 0));
    register(win, {
      t0: 2.6 + i * 0.085, dur: 0.85, ease: 'back.out(1.15)',
      from: { pos: outDir.multiplyScalar(6.5).add(new THREE.Vector3(0, 1.5 + rng() * 1.5, 0)), rotAxis: new THREE.Vector3(1, 0, 0), rotAngle: -0.12 },
    });
  });
  if (await breathe()) return null;

  /* ================= ROOF FACES (planes, tiles, structure) ================= */
  // face def: origin O, U (tile course dir), V (up slope), N out, polygon [[u,v]..], holes fn
  const faces = [];
  {
    // A: main front slope
    const O = new THREE.Vector3(-ROOF_HW, EDGE_Y, EDGE_Z);
    const U = new THREE.Vector3(1, 0, 0);
    const V = new THREE.Vector3(0, SIN, -COS);
    const N = new THREE.Vector3(0, COS, SIN);
    const L = 2 * ROOF_HW, S = SLOPE_LEN;
    const vVal = (d, x) => (d.hR - Math.abs(x - d.xc) * TAN - EDGE_Y) / SIN;
    const uOf = (x) => x + ROOF_HW;
    // outline polygon with dormer notches (u increases with x)
    const poly = [];
    poly.push([0, 0]);
    // D1 notch (use wallHalf edges)
    poly.push([uOf(D1.xc - D1.wallHalf), 0]);
    poly.push([uOf(D1.xc - D1.wallHalf), vVal(D1, D1.xc - D1.wallHalf) + 0.1]);
    poly.push([uOf(D1.xc), vVal(D1, D1.xc) + 0.1]);
    poly.push([uOf(D1.xc + D1.wallHalf), vVal(D1, D1.xc + D1.wallHalf) + 0.1]);
    poly.push([uOf(D1.xc + D1.wallHalf), 0]);
    // D2 notch — east side runs to the rake (L-plan corner)
    poly.push([uOf(D2.xc - D2.wallHalf), 0]);
    poly.push([uOf(D2.xc - D2.wallHalf), vVal(D2, D2.xc - D2.wallHalf) + 0.1]);
    poly.push([uOf(D2.xc), vVal(D2, D2.xc) + 0.1]);
    poly.push([L, vVal(D2, ROOF_HW) + 0.1]);
    poly.push([L, S]);
    poly.push([0, S]);
    const hidden = (u, v) => {
      const x = u - ROOF_HW;
      for (const d of [D1, D2]) {
        const dx = Math.abs(x - d.xc);
        const isD2East = (d === D2 && x > d.xc);
        if (dx < d.wallHalf + 0.03 || (isD2East && x > d.xc)) {
          if (v < vVal(d, x) + 0.14) return true;
        }
        if (dx < d.hw + 0.05 && v < vVal(d, x) + 0.14 && (vVal(d, x) - v) < 0.26) return true;
      }
      return false;
    };
    faces.push({ name: 'front', O, U, V, N, L, S, poly, hidden, heroOrder: 0 });
  }
  {
    // B: back slope
    const O = new THREE.Vector3(ROOF_HW, EDGE_Y, -EDGE_Z);
    const U = new THREE.Vector3(-1, 0, 0);
    const V = new THREE.Vector3(0, SIN, COS);
    const N = new THREE.Vector3(0, COS, -SIN);
    const L = 2 * ROOF_HW, S = SLOPE_LEN;
    faces.push({
      name: 'back', O, U, V, N, L, S,
      poly: [[0, 0], [L, 0], [L, S], [0, S]], hidden: () => false, heroOrder: 3,
    });
  }
  // dormer faces (west & east) for D1 and D2
  function dormerFaces(d, tag, heroOrder) {
    const Wd = d.hw / COS;
    const zEaveHit = (RIDGE - d.eavesY) / TAN;   // z where valley meets dormer eave line
    // west slope: U = +z (from death point toward front), N faces -x/up
    {
      const O = new THREE.Vector3(d.xc - d.hw, d.eavesY, d.deathZ);
      const U = new THREE.Vector3(0, 0, 1);
      const V = new THREE.Vector3(COS, SIN, 0);
      const N = new THREE.Vector3(-SIN, COS, 0);
      const L = d.frontZ - d.deathZ;
      const uvb = zEaveHit - d.deathZ;
      faces.push({
        name: tag + 'W', O, U, V, N, L, S: Wd,
        poly: [[uvb, 0], [L, 0], [L, Wd], [0, Wd]],
        hidden: (u, v) => u < uvb && v < (1 - u / uvb) * Wd,
        heroOrder,
      });
    }
    // east slope: U = -z (from front toward death point), N faces +x/up
    {
      const O = new THREE.Vector3(d.xc + d.hw, d.eavesY, d.frontZ);
      const U = new THREE.Vector3(0, 0, -1);
      const V = new THREE.Vector3(-COS, SIN, 0);
      const N = new THREE.Vector3(SIN, COS, 0);
      const L = d.frontZ - d.deathZ;
      const uvb = d.frontZ - zEaveHit;
      faces.push({
        name: tag + 'E', O, U, V, N, L, S: Wd,
        poly: [[0, 0], [uvb, 0], [L, Wd], [0, Wd]],
        hidden: (u, v) => u > uvb && v < ((u - uvb) / (L - uvb)) * Wd,
        heroOrder,
      });
    }
  }
  dormerFaces(D1, 'd1', 1);
  dormerFaces(D2, 'd2', 2);

  const faceBasis = (f) => new THREE.Matrix4().makeBasis(f.U, f.V, f.N);

  /* ---- roof structure planes (underlayment + battens) ---- */
  const roofStructure = [];
  faces.forEach((f, fi) => {
    const shape = new THREE.Shape();
    f.poly.forEach(([u, v], i) => (i === 0 ? shape.moveTo(u, v) : shape.lineTo(u, v)));
    shape.closePath();
    const geo = new THREE.ShapeGeometry(shape);
    const mesh = new THREE.Mesh(geo, underMat);
    const m = faceBasis(f).setPosition(f.O.clone().add(f.N.clone().multiplyScalar(-0.02)));
    mesh.applyMatrix4(m);
    const grp = new THREE.Group();
    grp.add(mesh);
    roofStructure.push(grp);
    const fromDir = f.N.clone().multiplyScalar(5).add(new THREE.Vector3(0, 4, 0));
    register(grp, {
      t0: 4.15 + fi * 0.16, dur: 1.0, ease: 'power4.out',
      from: { pos: fromDir, rotAxis: f.U.clone(), rotAngle: 0.10 },
      dust: fi === 0 ? { p: new THREE.Vector3(-2, EAVES, HD + 0.3), big: true } : null,
      impulse: fi === 0 ? 0.05 : 0,
    });
  });

  /* ---- fascia + soffit along eaves, verge boards on rakes ---- */
  {
    const trims = new THREE.Group();
    const mkFascia = (len, x, y, z, ry = 0) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(len, 0.16, 0.032), fasciaMat);
      m.position.set(x, y, z); m.rotation.y = ry; trims.add(m);
    };
    const mkSoffit = (len, x, z, ry = 0) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(len, 0.02, OH), soffitMat);
      m.position.set(x, EAVES - 0.02, z); m.rotation.y = ry; trims.add(m);
    };
    // front eaves segments (interrupted by dormer + gable)
    const segF = [[-ROOF_HW, D1.xc - D1.wallHalf], [D1.xc + D1.wallHalf, D2.xc - D2.wallHalf]];
    for (const [a, b] of segF) {
      mkFascia(b - a, (a + b) / 2, EDGE_Y + 0.02, EDGE_Z - 0.005);
      mkSoffit(b - a, (a + b) / 2, HD + OH / 2);
    }
    // back eaves
    mkFascia(2 * ROOF_HW, 0, EDGE_Y + 0.02, -EDGE_Z + 0.005);
    mkSoffit(2 * ROOF_HW, 0, -HD - OH / 2, 0);
    // dormer eaves fascia
    for (const d of [D1, D2]) {
      const zl = ((RIDGE - d.eavesY) / TAN + d.frontZ) / 2;
      const len = d.frontZ - (RIDGE - d.eavesY) / TAN;
      mkFascia(len, d.xc - d.hw, d.eavesY + 0.02, zl, Math.PI / 2);
      mkFascia(len, d.xc + d.hw, d.eavesY + 0.02, zl, Math.PI / 2);
    }
    // ridge beams — seal the slit between the top tile rows and the caps
    const mkRidgeBeam = (len, x, y, z, ry = 0) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(len, 0.17, 0.12), soffitMat);
      m.position.set(x, y, z); m.rotation.y = ry; trims.add(m);
    };
    mkRidgeBeam(2 * ROOF_HW, 0, RIDGE - 0.02, 0);
    mkRidgeBeam(D1.frontZ - D1.deathZ, D1.xc, D1.hR - 0.02, (D1.frontZ + D1.deathZ) / 2, Math.PI / 2);
    mkRidgeBeam(D2.frontZ - D2.deathZ, D2.xc, D2.hR - 0.02, (D2.frontZ + D2.deathZ) / 2, Math.PI / 2);
    // verge boards (windveren) along every rake — cover the cut tile edges
    const mkVerge = (pEave, pRidge, N, outward) => {
      const dir = pRidge.clone().sub(pEave);
      const len = dir.length() + 0.08; dir.normalize();
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.17, len), fasciaMat);
      const basis = new THREE.Matrix4().makeBasis(outward, N, dir);
      m.quaternion.setFromRotationMatrix(basis);
      m.position.copy(pEave).add(pRidge).multiplyScalar(0.5)
        .addScaledVector(N, 0.045).addScaledVector(outward, 0.012);
      trims.add(m);
    };
    const NF = new THREE.Vector3(0, COS, SIN), NB = new THREE.Vector3(0, COS, -SIN);
    for (const side of [-1, 1]) {
      const out = new THREE.Vector3(side, 0, 0);
      let eaveF = new THREE.Vector3(side * ROOF_HW, EDGE_Y, EDGE_Z);
      if (side > 0) {
        // east front rake starts above the valley (the cross gable owns the corner)
        const v0 = (D2.hR - Math.abs(ROOF_HW - D2.xc) * TAN - EDGE_Y) / SIN + 0.12;
        eaveF = new THREE.Vector3(ROOF_HW, EDGE_Y + v0 * SIN, EDGE_Z - v0 * COS);
      }
      mkVerge(eaveF, new THREE.Vector3(side * ROOF_HW, RIDGE, 0), NF, out);
      mkVerge(new THREE.Vector3(side * ROOF_HW, EDGE_Y, -EDGE_Z), new THREE.Vector3(side * ROOF_HW, RIDGE, 0), NB, out);
    }
    for (const d of [D1, D2]) {
      const out = new THREE.Vector3(0, 0, 1);
      mkVerge(new THREE.Vector3(d.xc - d.hw, d.eavesY, d.frontZ), new THREE.Vector3(d.xc, d.hR, d.frontZ), new THREE.Vector3(-SIN, COS, 0), out);
      mkVerge(new THREE.Vector3(d.xc + d.hw, d.eavesY, d.frontZ), new THREE.Vector3(d.xc, d.hR, d.frontZ), new THREE.Vector3(SIN, COS, 0), out);
    }
    register(trims, {
      t0: 5.0, dur: 0.8, ease: 'power3.out', fade: true,
      from: { pos: new THREE.Vector3(0, -0.8, 0.8) },
    });
  }

  /* ---- valley flashings (zinc) ---- */
  {
    const valleys = new THREE.Group();
    const addValley = (d, side) => {
      const zb = (RIDGE - d.eavesY) / TAN;
      const bottom = new THREE.Vector3(d.xc + side * d.hw, d.eavesY, zb);
      const top = new THREE.Vector3(d.xc, d.hR, d.deathZ);
      const dir = bottom.clone().sub(top);
      const len = dir.length(); dir.normalize();
      const mainN = new THREE.Vector3(0, COS, SIN);
      const dormN = new THREE.Vector3(-side * SIN, COS, 0);
      for (const [n, other] of [[mainN, dormN], [dormN, mainN]]) {
        const sideV = new THREE.Vector3().crossVectors(dir, n).normalize();
        if (sideV.dot(other) > 0) sideV.negate();
        const w = 0.32;
        const geo = new THREE.PlaneGeometry(len, w);
        const mesh = new THREE.Mesh(geo, zincMat);
        mesh.material = zincMat;
        const basis = new THREE.Matrix4().makeBasis(dir, sideV, new THREE.Vector3().crossVectors(dir, sideV).normalize());
        mesh.quaternion.setFromRotationMatrix(basis);
        mesh.position.copy(top).addScaledVector(dir, len / 2).addScaledVector(sideV, w / 2 * 0.92).addScaledVector(n, 0.006);
        valleys.add(mesh);
      }
    };
    addValley(D1, -1); addValley(D1, 1);
    addValley(D2, -1); addValley(D2, 1);
    valleys.traverse((o) => { if (o.isMesh) o.material.side = THREE.DoubleSide; });
    register(valleys, {
      t0: 5.1, dur: 0.7, ease: 'power2.out', fade: true,
      from: { pos: new THREE.Vector3(0, 1.2, 0) },
    });
  }

  /* ================= THE TILE CASCADE (hero) ================= */
  // subtle terracotta blend — mostly uniform, gentle batch variation
  const tilePalette = [
    0xb85c33, 0xb45832, 0xb0552f, 0xbc5f36, 0xa85230,
    0xb85c33, 0xb2562f, 0xc0653a, 0xa04d2c, 0xb85c33,
    0xae5430, 0xb65a31,
  ].map((c) => new THREE.Color(c).convertSRGBToLinear());

  const tileGeo = makePanTileGeometry();
  const tileRecords = [];
  const heroStart = [5.35, 6.35, 6.75, 5.7]; // per heroOrder: front, d1, d2, back
  const heroSpread = [2.1, 0.9, 1.0, 1.5];

  faces.forEach((f) => {
    // tile local axes: X across the course (U), Y = roof normal, Z = down-slope
    const downSlope = new THREE.Vector3().crossVectors(f.U, f.N).normalize();
    const basis = new THREE.Matrix4().makeBasis(f.U, f.N, downSlope);
    const q = new THREE.Quaternion().setFromRotationMatrix(basis);
    const cols = Math.ceil(f.L / TILE_W);
    const rows = Math.ceil((f.S - 0.05) / TILE_P) + 1;
    const inPoly = (u, v) => pointInPoly(u, v, f.poly);
    for (let r = 0; r < rows; r++) {
      let lastU = -1e9;
      for (let c = -1; c <= cols; c++) {
        // pan tiles hook side-by-side in straight columns (no shingle stagger)
        let u = c * TILE_W + 0.02;
        const vRaw = r * TILE_P + 0.18;
        if (vRaw > f.S - 0.25 + TILE_P) continue;          // single clamped top row only
        const v = Math.min(vRaw, f.S - 0.25);
        // roofer's cut: edge tiles trimmed flush with the rake
        u = THREE.MathUtils.clamp(u, 0.17, f.L - 0.17);
        if (u - lastU < 0.12) continue;                     // dedupe clamped edge tiles
        if (!inPoly(THREE.MathUtils.clamp(u, 0.03, f.L - 0.03), v) || f.hidden(u, v)) continue;
        lastU = u;
        const pos = f.O.clone()
          .addScaledVector(f.U, u)
          .addScaledVector(f.V, v)
          .addScaledVector(f.N, 0.045);
        const jq = new THREE.Quaternion().setFromEuler(new THREE.Euler(
          0.06 + (rng() - 0.5) * 0.015, (rng() - 0.5) * 0.008, (rng() - 0.5) * 0.01
        ));
        const rot = q.clone().multiply(jq);
        // colour: mostly even terracotta, mild per-tile + faint batch tint,
        // with the occasional weathered darker tile
        let col = tilePalette[(rng() * tilePalette.length) | 0].clone();
        const batch = Math.sin(r * 3.1 + c * 0.35) * 0.012;
        col.multiplyScalar((rng() < 0.04 ? 0.9 : 1) * (0.97 + rng() * 0.06 + batch));
        // cascade wave: bottom rows first, sweeping across
        const t0 = heroStart[f.heroOrder]
          + (v / f.S) * heroSpread[f.heroOrder]
          + (u / f.L) * 0.35
          + rng() * 0.12;
        const from = f.N.clone().multiplyScalar(2.4 + rng() * 0.8)
          .add(new THREE.Vector3((rng() - 0.5) * 1.2, 1.5 + rng() * 1.0, (rng() - 0.5) * 0.6));
        tileRecords.push({
          pos, rot, col, t0, dur: 0.5 + rng() * 0.1, from,
          tumble: new THREE.Quaternion().setFromEuler(new THREE.Euler(-(0.5 + rng() * 0.5), (rng() - 0.5) * 0.4, (rng() - 0.5) * 0.2)),
        });
      }
    }
  });

  function pointInPoly(x, y, poly) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, yi] = poly[i], [xj, yj] = poly[j];
      if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
    }
    return inside;
  }

  /* ---- ridge caps ---- */
  const capGeo = makeRidgeCapGeometry();
  const capRecords = [];
  function ridgeRun(p0, p1, t0, spread) {
    const dir = p1.clone().sub(p0);
    const len = dir.length(); dir.normalize();
    const up = new THREE.Vector3(0, 1, 0);
    const side = new THREE.Vector3().crossVectors(up, dir).normalize();
    const basis = new THREE.Matrix4().makeBasis(side, up, dir);
    const q = new THREE.Quaternion().setFromRotationMatrix(basis);
    const n = Math.floor(len / 0.365);
    for (let i = 0; i < n; i++) {
      const pos = p0.clone().addScaledVector(dir, (i + 0.5) * 0.365);
      const col = tilePalette[(rng() * tilePalette.length) | 0].clone().multiplyScalar(0.7 + rng() * 0.08);
      capRecords.push({
        pos, rot: q.clone(), col,
        t0: t0 + (i / n) * spread + rng() * 0.05, dur: 0.45,
        from: new THREE.Vector3(0, 2.2 + rng() * 0.6, 0),
        tumble: new THREE.Quaternion().setFromEuler(new THREE.Euler((rng() - 0.5) * 0.5, 0, (rng() - 0.5) * 0.3)),
      });
    }
  }
  ridgeRun(new THREE.Vector3(-ROOF_HW + 0.05, RIDGE + 0.055, 0), new THREE.Vector3(ROOF_HW - 0.05, RIDGE + 0.055, 0), 8.0, 0.9);
  ridgeRun(new THREE.Vector3(D1.xc, D1.hR + 0.055, D1.frontZ - 0.05), new THREE.Vector3(D1.xc, D1.hR + 0.055, D1.deathZ + 0.12), 8.35, 0.4);
  ridgeRun(new THREE.Vector3(D2.xc, D2.hR + 0.055, D2.frontZ - 0.05), new THREE.Vector3(D2.xc, D2.hR + 0.055, D2.deathZ + 0.12), 8.55, 0.45);

  /* ---- instanced cascade driver ---- */
  class Cascade {
    constructor(geo, mat, records) {
      this.mesh = new THREE.InstancedMesh(geo, mat, records.length);
      this.mesh.castShadow = true;
      this.mesh.receiveShadow = true;
      // instances animate from far off-screen; a cached bounding sphere would mis-cull
      this.mesh.frustumCulled = false;
      this.records = records;
      this.dummy = new THREE.Object3D();
      this.qTmp = new THREE.Quaternion();
      const zero = new THREE.Matrix4().makeScale(0, 0, 0);
      records.forEach((rec, i) => {
        this.mesh.setMatrixAt(i, zero);
        this.mesh.setColorAt(i, rec.col);
      });
      this.mesh.instanceColor.needsUpdate = true;
      this.lastT = -1;
      house.add(this.mesh);
    }
    setTime(t) {
      if (t === this.lastT) return;
      this.lastT = t;
      const d = this.dummy;
      const qTmp = this.qTmp;
      let dirty = false;
      for (let i = 0; i < this.records.length; i++) {
        const r = this.records[i];
        const p = (t - r.t0) / r.dur;
        if (p <= 0) {
          if (r.state !== 0) { this.mesh.setMatrixAt(i, ZERO_M); r.state = 0; dirty = true; }
          continue;
        }
        if (p >= 1) {
          if (r.state === 2) continue;
          d.position.copy(r.pos); d.quaternion.copy(r.rot); d.scale.setScalar(1);
          d.updateMatrix(); this.mesh.setMatrixAt(i, d.matrix);
          r.state = 2; dirty = true;
          continue;
        }
        r.state = 1; dirty = true;
        // ease: fast in, firm seat with a 3% through-plane dip
        const e = easeOutBack(Math.min(1, p * 1.02), 1.25);
        d.position.copy(r.pos).addScaledVector(r.from, 1 - e);
        qTmp.copy(r.tumble).slerp(IDENTITY_Q, easeOutCubic(p));
        d.quaternion.copy(r.rot).multiply(qTmp);
        d.scale.setScalar(1);
        d.updateMatrix();
        this.mesh.setMatrixAt(i, d.matrix);
      }
      if (dirty) this.mesh.instanceMatrix.needsUpdate = true;
    }
  }
  const ZERO_M = new THREE.Matrix4().makeScale(0, 0, 0);
  const IDENTITY_Q = new THREE.Quaternion();
  const easeOutCubic = (p) => 1 - Math.pow(1 - p, 3);
  const easeOutBack = (p, s = 1.25) => 1 + (s + 1) * Math.pow(p - 1, 3) + s * Math.pow(p - 1, 2);

  const tileCascade = new Cascade(tileGeo, tileMat, tileRecords);
  const capCascade = new Cascade(capGeo, ridgeMat, capRecords);
  if (await breathe()) return null;

  /* ================= ROOF FURNITURE ================= */
  // Velux roof window on the big front slope, left of the 1911 dormer
  {
    const velux = makeVelux({ frameMat: veluxFrameMat, glassMat: veluxGlassMat, flashMat: zincMat });
    const f = faces[0];
    const u = (-4.5) + ROOF_HW, v = 3.6;
    const pos = f.O.clone().addScaledVector(f.U, u).addScaledVector(f.V, v).addScaledVector(f.N, 0.09);
    const basis = new THREE.Matrix4().makeBasis(f.U, f.N, new THREE.Vector3().crossVectors(f.U, f.N));
    velux.quaternion.setFromRotationMatrix(basis);
    velux.position.copy(pos);
    register(velux, {
      t0: 8.75, dur: 0.9, ease: 'power4.out',
      from: { pos: f.N.clone().multiplyScalar(3.5).add(new THREE.Vector3(0, 2, 1)), rotAxis: f.U.clone(), rotAngle: -0.35 },
      dust: { p: pos.clone() },
    });
  }
  // chimney on the main ridge (with zinc flashing skirt)
  {
    const chim = makeChimney({ brickMat: brickMatFor(), capMat, potMat });
    const leadMat = new THREE.MeshStandardMaterial({ color: 0x4b4e53, metalness: 0.55, roughness: 0.62, envMapIntensity: 0.5 });
    const skirt = new THREE.Group();
    for (const s of [-1, 1]) {
      const wing = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 0.36), leadMat);
      wing.rotation.x = s * (PITCH - Math.PI / 2);
      wing.position.set(0, 0.34 - 0.36 * TAN, s * 0.36);
      skirt.add(wing);
    }
    chim.add(skirt);
    chim.position.set(-3.4, RIDGE - 0.25, 0);
    register(chim, {
      t0: 9.0, dur: 0.95, ease: 'power4.out', squash: 0.97,
      from: { pos: new THREE.Vector3(0.5, 5, 0.5), rotAxis: new THREE.Vector3(0, 1, 0), rotAngle: 0.5 },
      dust: { p: new THREE.Vector3(-3.4, RIDGE + 0.1, 0.3), big: true },
      impulse: 0.05,
    });
  }
  // stainless flue
  {
    const flue = makeFlue({ mat: steelMat });
    flue.position.set(1.3, RIDGE - 0.5, -0.55);
    register(flue, {
      t0: 9.35, dur: 0.8, ease: 'power3.out',
      from: { pos: new THREE.Vector3(0, 4.5, 0), rotAxis: new THREE.Vector3(0, 1, 0), rotAngle: 2.2 },
    });
  }

  /* ================= GUTTERS & DOWNSPOUTS ================= */
  const gutterY = EDGE_Y - 0.055, gutterZ = EDGE_Z + 0.055;
  const gutterRuns = [
    // [len, cx, cy, cz, ry]
    [D1.xc - D1.wallHalf + ROOF_HW, (-ROOF_HW + D1.xc - D1.wallHalf) / 2, gutterY, gutterZ, 0],
    [(D2.xc - D2.wallHalf) - (D1.xc + D1.wallHalf), (D1.xc + D1.wallHalf + D2.xc - D2.wallHalf) / 2, gutterY, gutterZ, 0],
    [2 * ROOF_HW, 0, gutterY, -gutterZ, Math.PI],
  ];
  // dormer side gutters (like the photo's little gable gutter)
  for (const d of [D1, D2]) {
    const z0 = (RIDGE - d.eavesY) / TAN + 0.15, z1 = d.frontZ + 0.02;
    gutterRuns.push([z1 - z0, d.xc - d.hw - 0.05, d.eavesY - 0.055, (z0 + z1) / 2, Math.PI / 2]);
    gutterRuns.push([z1 - z0, d.xc + d.hw + 0.05, d.eavesY - 0.055, (z0 + z1) / 2, -Math.PI / 2]);
  }
  gutterRuns.forEach((g, i) => {
    const gut = makeGutter(g[0], { mat: zincMat, bracketMat: zincMat });
    gut.position.set(g[1], g[2], g[3]);
    gut.rotation.y = g[4];
    const slideDir = new THREE.Vector3(Math.cos(g[4]), 0, -Math.sin(g[4]) * 0);
    register(gut, {
      t0: 9.7 + i * 0.12, dur: 0.8, ease: 'power3.out',
      from: { pos: new THREE.Vector3(-Math.cos(g[4]) * (g[0] + 3), 0.5, Math.sin(g[4]) * (g[0] + 2)) },
    });
  });
  // [x, yTopAtGutter, z, rotY, neckOut] — anchored at gutter outlet, pipe hugs the wall
  const spouts = [
    [-6.15, gutterY - 0.07, gutterZ, 0, gutterZ - HD - 0.06],
    [D1.xc - D1.hw - 0.05, D1.eavesY - 0.12, D1.frontZ - 0.18, -Math.PI / 2, D1.hw - D1.wallHalf - 0.01],
    [D2.xc + D2.hw + 0.05, D2.eavesY - 0.12, D2.frontZ - 0.18, Math.PI / 2, D2.hw - D2.wallHalf - 0.01],
    [-6.15, gutterY - 0.07, -gutterZ, Math.PI, gutterZ - HD - 0.06],
    [6.15, gutterY - 0.07, -gutterZ, Math.PI, gutterZ - HD - 0.06],
  ];
  spouts.forEach((s, i) => {
    const spout = makeDownspout(s[1] - 0.28, { mat: zincMat, neckOut: s[4] });
    spout.position.set(s[0], s[1], s[2]);
    spout.rotation.y = s[3];
    register(spout, {
      t0: 10.15 + i * 0.1, dur: 0.7, ease: 'power3.out', fade: true,
      from: { pos: new THREE.Vector3(0, 3, 0) },
    });
  });

  /* ================= CONTACT SHADOW (transparent-safe) ================= */
  const shadowPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(46, 34),
    new THREE.ShadowMaterial({ opacity: 0.0, color: 0x1a1410 })
  );
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = 0.001;
  shadowPlane.receiveShadow = true;
  scene.add(shadowPlane);

  const aoBlob = new THREE.Mesh(
    new THREE.PlaneGeometry(2 * HW + 7, 2 * HD + 7),
    new THREE.MeshBasicMaterial({ map: aoBlobTexture(), transparent: true, opacity: 0, depthWrite: false })
  );
  aoBlob.rotation.x = -Math.PI / 2;
  aoBlob.position.y = 0.0005;
  scene.add(aoBlob);

  /* ================= DUST (deterministic) ================= */
  const dustTex = dustTexture();
  const dustEvents = [];
  parts.forEach((p) => {
    if (p.dust) {
      dustEvents.push({ t: p.t0 + p.dur * 0.9, p: p.dust.p, big: !!p.dust.big, seed: dustEvents.length * 7 + 1 });
    }
  });
  const dustSprites = [];
  const dustGroup = new THREE.Group();
  scene.add(dustGroup);
  dustEvents.forEach((ev) => {
    const n = ev.big ? 9 : 5;
    const r = mulberry32(ev.seed);
    for (let i = 0; i < n; i++) {
      const mat = new THREE.SpriteMaterial({ map: dustTex, transparent: true, opacity: 0, depthWrite: false });
      const s = new THREE.Sprite(mat);
      const dir = new THREE.Vector3((r() - 0.5) * 2, 0.12 + r() * 0.45, (r() - 0.5) * 2).normalize();
      dustSprites.push({
        sprite: s, t0: ev.t + r() * 0.08, dur: 0.85 + r() * 0.4,
        origin: ev.p.clone().add(new THREE.Vector3((r() - 0.5) * 0.8, 0, (r() - 0.5) * 0.5)),
        dir, dist: (ev.big ? 1.5 : 0.9) * (0.5 + r() * 0.8),
        size0: 0.25 + r() * 0.3, size1: (ev.big ? 1.9 : 1.2) * (0.7 + r() * 0.6),
        maxO: (ev.big ? 0.4 : 0.3) * (0.6 + r() * 0.5),
      });
      dustGroup.add(s);
    }
  });
  function updateDust(t) {
    for (const d of dustSprites) {
      const p = (t - d.t0) / d.dur;
      if (p <= 0 || p >= 1) { d.sprite.material.opacity = 0; d.sprite.visible = false; continue; }
      d.sprite.visible = true;
      const e = easeOutCubic(p);
      d.sprite.position.copy(d.origin).addScaledVector(d.dir, e * d.dist);
      const sz = d.size0 + (d.size1 - d.size0) * e;
      d.sprite.scale.setScalar(sz);
      d.sprite.material.opacity = d.maxO * Math.sin(Math.min(1, p * 1.15) * Math.PI);
    }
  }

  /* ================= TIMELINE ================= */
  const tl = gsap.timeline({ paused: true });
  let DURATION = 0;

  parts.forEach((p) => {
    const rest = p.obj.position.clone();
    const restRot = p.obj.quaternion.clone();
    p.restPos = rest;

    // start displaced
    p.obj.position.add(p.from.pos);
    if (p.from.rotAxis) {
      p.obj.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(p.from.rotAxis.clone().normalize(), p.from.rotAngle));
    }
    p.obj.visible = false;

    const fadeMats = [];
    if (p.fade) {
      p.obj.traverse((o) => {
        if (o.isMesh) { o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = 0; fadeMats.push(o.material); }
      });
    }

    tl.set(p.obj, { visible: true }, p.t0);
    tl.to(p.obj.position, { x: rest.x, y: rest.y, z: rest.z, duration: p.dur, ease: p.ease }, p.t0);
    if (p.from.rotAxis) {
      const q = { t: 0 };
      const startQ = p.obj.quaternion.clone();
      tl.to(q, {
        t: 1, duration: p.dur, ease: p.ease,
        onUpdate: () => p.obj.quaternion.slerpQuaternions(startQ, restRot, q.t),
      }, p.t0);
    }
    for (const m of fadeMats) {
      tl.to(m, { opacity: 1, duration: p.dur * 0.7, ease: 'power1.out' }, p.t0 + p.dur * 0.05);
    }
    if (p.squash) {
      tl.to(p.obj.scale, { y: p.squash, duration: 0.09, ease: 'power2.in' }, p.t0 + p.dur * 0.9);
      tl.to(p.obj.scale, { y: 1, duration: 0.4, ease: 'elastic.out(1.4, 0.45)' }, p.t0 + p.dur * 0.9 + 0.09);
    }
    DURATION = Math.max(DURATION, p.t0 + p.dur + 0.6);
  });

  // shadow build-up
  tl.to(shadowPlane.material, { opacity: 0.42, duration: 2.2, ease: 'power1.inOut' }, 0.3);
  tl.to(aoBlob.material, { opacity: 0.85, duration: 2.4, ease: 'power1.inOut' }, 0.4);

  // cascades end inside the parts window; make sure duration covers them
  const lastTile = tileRecords.reduce((m, r) => Math.max(m, r.t0 + r.dur), 0);
  const lastCap = capRecords.reduce((m, r) => Math.max(m, r.t0 + r.dur), 0);
  DURATION = Math.max(DURATION, lastTile + 0.4, lastCap + 0.4, 12.4);
  tl.set({}, {}, DURATION); // pad timeline to full duration

  /* camera impulses (thuds) */
  const impulses = [];
  parts.forEach((p) => { if (p.impulse) impulses.push({ t: p.t0 + p.dur * 0.92, amp: p.impulse }); });
  impulses.push({ t: heroStart[0] + 0.15, amp: 0.02 });

  /* ================= CAMERA CHOREOGRAPHY ================= */
  // keyframes: [time, posX,Y,Z, lookX,Y,Z]
  const camKeys = [
    [0.0, -17.5, 2.4, 26.5, 0.0, 3.4, 0.0],
    [2.4, -14.5, 3.4, 25.0, 0.0, 3.7, 0.0],
    [4.4, -8.0, 6.0, 23.5, -0.3, 4.2, 0.0],
    [6.6, 2.5, 13.5, 20.0, 0.3, 5.0, 0.3],
    [8.6, 8.5, 12.5, 20.0, 0.6, 5.0, 0.2],
    [10.6, 11.5, 8.0, 22.0, 0.6, 4.4, 0.0],
    [12.6, -11.0, 6.6, 23.5, 0.0, 4.25, 0.0],
  ];
  function sampleCam(t, outPos, outLook) {
    const ks = camKeys;
    if (t <= ks[0][0]) { setK(ks[0]); return; }
    if (t >= ks[ks.length - 1][0]) { setK(ks[ks.length - 1]); return; }
    let i = 0;
    while (i < ks.length - 2 && t > ks[i + 1][0]) i++;
    const k0 = ks[Math.max(0, i - 1)], k1 = ks[i], k2 = ks[i + 1], k3 = ks[Math.min(ks.length - 1, i + 2)];
    let u = (t - k1[0]) / (k2[0] - k1[0]);
    u = u * u * (3 - 2 * u); // smooth the segment
    for (let c = 0; c < 6; c++) {
      const v = catmull(k0[c + 1], k1[c + 1], k2[c + 1], k3[c + 1], u);
      if (c < 3) outPos.setComponent(c, v); else outLook.setComponent(c - 3, v);
    }
    function setK(k) { outPos.set(k[1], k[2], k[3]); outLook.set(k[4], k[5], k[6]); }
  }
  const catmull = (p0, p1, p2, p3, t) => {
    const v0 = (p2 - p0) * 0.5, v1 = (p3 - p1) * 0.5;
    const t2 = t * t, t3 = t2 * t;
    return (2 * p1 - 2 * p2 + v0 + v1) * t3 + (-3 * p1 + 3 * p2 - 2 * v0 - v1) * t2 + v0 * t + p1;
  };

  const camPos = new THREE.Vector3(), camLook = new THREE.Vector3();
  const orbSph = new THREE.Spherical(), orbOff = new THREE.Vector3();
  let orbit = { yaw: 0, pitch: 0, tYaw: 0, tPitch: 0, active: false, lastInput: 0 };

  function applyCamera(t, wallT) {
    sampleCam(Math.min(t, camKeys[camKeys.length - 1][0]), camPos, camLook);
    // idle drift after assembly
    const idleT = Math.max(0, t - DURATION);
    if (idleT > 0) {
      const drift = Math.sin(idleT * 0.21) * 0.045 + Math.sin(idleT * 0.09) * 0.03;
      const bob = Math.sin(idleT * 0.16) * 0.10;
      const px = camPos.x, pz = camPos.z;
      camPos.x = px * Math.cos(drift) - pz * Math.sin(drift);
      camPos.z = px * Math.sin(drift) + pz * Math.cos(drift);
      camPos.y += bob;
    }
    // framing: keep the house comfortably inside narrow canvases and honour
    // the caller's distance multiplier (the keys were tuned for 16:9)
    const aspectComp = Math.min(1.5, Math.max(1, Math.pow((16 / 9) / camera.aspect, 0.6)));
    const distScale = cameraDistance * aspectComp;
    if (distScale !== 1) {
      camPos.sub(camLook).multiplyScalar(distScale).add(camLook);
    }
    // user orbit offset (post-assembly nicety)
    orbit.yaw += (orbit.tYaw - orbit.yaw) * 0.08;
    orbit.pitch += (orbit.tPitch - orbit.pitch) * 0.08;
    if (Math.abs(orbit.yaw) > 1e-4 || Math.abs(orbit.pitch) > 1e-4) {
      orbOff.copy(camPos).sub(camLook);
      orbSph.setFromVector3(orbOff);
      orbSph.theta -= orbit.yaw;
      orbSph.phi = THREE.MathUtils.clamp(orbSph.phi + orbit.pitch, 0.9, 1.52);
      camPos.copy(camLook).add(orbOff.setFromSpherical(orbSph));
    }
    // impact impulses
    let iy = 0, ix = 0;
    for (const im of impulses) {
      const dt = t - im.t;
      if (dt > 0 && dt < 0.6) {
        const k = Math.exp(-dt * 8) * Math.sin(dt * 34);
        iy += im.amp * k; ix += im.amp * 0.35 * k;
      }
    }
    camera.position.copy(camPos);
    camera.position.x += ix; camera.position.y += iy;
    camera.lookAt(camLook);
  }

  /* ================= playback ================= */
  const clock = new THREE.Clock();
  let playhead = 0;
  let playing = false;
  let rafId = 0;
  let disposed = false;

  function renderAt(t) {
    playhead = t;
    tl.time(Math.min(t, Math.max(0.0001, tl.duration())), false);
    tileCascade.setTime(t);
    capCascade.setTime(t);
    updateDust(t);
    applyCamera(t);
    renderer.render(scene, camera);
  }

  // optional time-compression: play the full choreography in `assemblySeconds`,
  // then idle at natural speed (nothing is removed, everything just runs faster)
  const speed = assemblySeconds ? Math.max(0.25, DURATION / assemblySeconds) : 1;

  /* runtime downgrade: if the first 2s of assembly can't hold 40 fps,
     shed the two biggest per-frame costs without a visible style change:
     pixel ratio → 1.25 and the tile cascade's shadow casting (the ~2,300
     instanced tiles are the dominant shadow-pass cost; the roof still
     shadows via its structure planes), plus a 1024 shadow map. */
  let fpsFrames = 0, fpsTime = 0, fpsChecked = false;
  function degrade(fps) {
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
    setSize();
    tileCascade.mesh.castShadow = false;
    capCascade.mesh.castShadow = false;
    sun.shadow.mapSize.set(1024, 1024);
    if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; }
    if (debug) console.info(`[houseScene] ${fps.toFixed(1)} fps in first 2s → downgraded: pixelRatio ≤1.25, tile shadows off, 1024 shadow map`);
  }

  function loop() {
    if (disposed) return;
    rafId = requestAnimationFrame(loop);
    const dt = Math.min(clock.getDelta(), 0.1);
    if (playing && !hidden) {
      const s = playhead < DURATION ? speed : 1;
      renderAt(playhead + dt * s);
      if (!fpsChecked) {
        fpsFrames++; fpsTime += dt;
        if (fpsTime >= 2) {
          fpsChecked = true;
          const fps = fpsFrames / fpsTime;
          if (fps < 40) degrade(fps);
          else if (debug) console.info(`[houseScene] ${fps.toFixed(1)} fps in first 2s → keeping quality "${quality}"`);
        }
      }
    }
    if (!orbit.active && performance.now() - orbit.lastInput > 3500) { orbit.tYaw = 0; orbit.tPitch = 0; }
  }

  /* battery-friendly: stop rendering when the tab or section is not visible */
  let hidden = false;
  const onVis = () => { hidden = document.hidden; clock.getDelta(); };
  document.addEventListener('visibilitychange', onVis);
  const io = typeof IntersectionObserver !== 'undefined'
    ? new IntersectionObserver((entries) => {
        hidden = document.hidden || !entries[0].isIntersecting;
        clock.getDelta();
      })
    : null;
  io?.observe(container);

  /* pointer orbit (enabled once assembled) */
  const el = renderer.domElement;
  let dragging = false, lx = 0, ly = 0;
  el.style.touchAction = 'pan-y';
  el.addEventListener('pointerdown', (e) => {
    if (playhead < DURATION - 0.5) return;
    dragging = true; orbit.active = true; lx = e.clientX; ly = e.clientY;
    el.setPointerCapture(e.pointerId);
  });
  el.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    orbit.tYaw = THREE.MathUtils.clamp(orbit.tYaw + (e.clientX - lx) * 0.004, -0.55, 0.55);
    orbit.tPitch = THREE.MathUtils.clamp(orbit.tPitch + (e.clientY - ly) * 0.003, -0.22, 0.18);
    lx = e.clientX; ly = e.clientY;
  });
  const endDrag = () => { dragging = false; orbit.active = false; orbit.lastInput = performance.now(); };
  el.addEventListener('pointerup', endDrag);
  el.addEventListener('pointercancel', endDrag);

  /* resize */
  function setSize() {
    const w = container.clientWidth || 800, h = container.clientHeight || 450;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  setSize();
  const ro = new ResizeObserver(setSize);
  ro.observe(container);

  /* boot — respect prefers-reduced-motion: show the finished house instead */
  const reducedMotion = typeof matchMedia !== 'undefined'
    && matchMedia('(prefers-reduced-motion: reduce)').matches;
  // prewarm: one frame with the house fully assembled compiles every shader
  // program and uploads every texture NOW, instead of hitching the animation
  // each time a part first becomes visible (both renders happen in the same
  // task, so the finished house is never actually painted)
  renderAt(DURATION + 0.1);
  if (reducedMotion) {
    playing = false;
  } else {
    renderAt(0);
    if (autoplay) playing = true;
  }
  loop();

  return {
    renderer, scene, camera,
    duration: DURATION,
    seek(t) { playing = false; clock.getDelta(); renderAt(t); },
    renderRaw() { renderer.render(scene, camera); },
    play() { playing = true; clock.getDelta(); },
    pause() { playing = false; },
    replay() { playhead = 0; clock.getDelta(); renderAt(0); playing = true; },
    dispose() {
      disposed = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io?.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      tl.kill();
      freeAll();
    },
  };
}
