/* ============================================================
   Geometry builders for the dakdekker hero house.
   All dimensions in meters; Y up; front facade faces +Z.
   ============================================================ */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { mulberry32 } from './textures.js';

/* ============================================================
   ROOF PAN TILE — interlocking S-profile ("Hollandse pan").
   Visible exposure ~0.30 x 0.34 m; geometry slightly larger so
   rows/columns overlap like real coursing.
   ============================================================ */
export function makePanTileGeometry({
  width = 0.335,      // across the roof (u)
  length = 0.41,      // down the slope (v)
  sCurve = 0.034,     // S-profile amplitude
  sag = 0.028,        // longitudinal curvature (pan belly)
  wSegs = 14,
  lSegs = 6,
} = {}) {
  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];

  const profile = (u) => {
    // interlocking S: high left roll, dip, then rising lip at right
    const t = u * Math.PI * 2;
    let y = Math.sin(t + Math.PI * 0.5) * sCurve * 0.5;
    // right-edge interlock lip
    if (u > 0.86) y += (u - 0.86) / 0.14 * sCurve * 0.7;
    return y;
  };

  for (let j = 0; j <= lSegs; j++) {
    const v = j / lSegs;
    // pan belly along length + nose dip at the bottom edge
    const bell = Math.sin(v * Math.PI) * sag * 0.35;
    const nose = v > 0.88 ? -(v - 0.88) / 0.12 * sag * 1.1 : 0;
    for (let i = 0; i <= wSegs; i++) {
      const u = i / wSegs;
      const x = (u - 0.5) * width;
      const z = (v - 0.5) * length;
      const y = profile(u) + bell + nose;
      positions.push(x, y, z);
      uvs.push(u, v);
    }
  }
  for (let j = 0; j < lSegs; j++) {
    for (let i = 0; i < wSegs; i++) {
      const a = j * (wSegs + 1) + i;
      const b = a + 1;
      const c = a + wSegs + 1;
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }

  // bottom-edge flap so the tile reads thick from below
  const rowStart = positions.length / 3;
  for (let i = 0; i <= wSegs; i++) {
    const u = i / wSegs;
    const x = (u - 0.5) * width;
    const zEdge = 0.5 * length;
    const yTop = profile(u) - sag * 1.1 * 0.35;
    positions.push(x, yTop, zEdge, x, yTop - 0.022, zEdge);
    uvs.push(u, 1, u, 0.96);
  }
  for (let i = 0; i < wSegs; i++) {
    const a = rowStart + i * 2, b = a + 1, c = a + 2, d = a + 3;
    indices.push(a, b, c, c, b, d);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/* ---------- ridge cap: tapered half-cylinder with end lip ---------- */
export function makeRidgeCapGeometry({ radius = 0.13, length = 0.40, taper = 0.86 } = {}) {
  const segs = 12, lSegs = 3;
  const positions = [], uvs = [], indices = [];
  for (let j = 0; j <= lSegs; j++) {
    const v = j / lSegs;
    const r = radius * (1 - (1 - taper) * v);
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI;
      positions.push(Math.cos(a) * r, Math.sin(a) * r, (v - 0.5) * length);
      uvs.push(i / segs, v);
    }
  }
  for (let j = 0; j < lSegs; j++) {
    for (let i = 0; i < segs; i++) {
      const a = j * (segs + 1) + i, b = a + 1, c = a + segs + 1, d = c + 1;
      indices.push(a, b, c, b, d, c);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/* ============================================================
   WINDOW — 1911 sash window with segmental brick arch,
   cast-stone sill, white frame, divided upper sash.
   Anchor: center of the opening, ON the wall plane (z=0 local,
   +z out of the wall).
   ============================================================ */
export function makeWindow({
  w = 1.05, h = 1.75,
  archRise = 0.13,
  reveal = 0.14,
  frameMat, glassMat, revealMat, sillMat, archMat, interiorMat,
  barsUpper = 3, upperFrac = 0.38,
  arched = true,
} = {}) {
  const g = new THREE.Group();
  const fw = 0.062; // frame member width

  // the wall itself carries the real opening; we add the dark interior backplane
  const box = new THREE.Group();
  const inter = new THREE.Mesh(new THREE.PlaneGeometry(w * 1.02, h * 1.1), interiorMat);
  inter.position.z = -reveal - 0.06;
  box.add(inter);

  // --- outer frame: all bars merged into a single mesh ---
  const fz = -reveal + 0.035;
  const frame = new THREE.Group();
  const barGeos = [];
  const mkBar = (bw, bh, x, y, z = 0) => {
    const g = new THREE.BoxGeometry(bw, bh, 0.055);
    g.translate(x, y, fz + z);
    barGeos.push(g);
  };
  mkBar(fw, h, -w / 2 + fw / 2, 0);
  mkBar(fw, h, w / 2 - fw / 2, 0);
  mkBar(w, fw * 1.15, 0, h / 2 - fw * 0.58);
  mkBar(w, fw * 1.5, 0, -h / 2 + fw * 0.75);
  // transom between upper/lower sash
  const ty = h / 2 - h * upperFrac;
  mkBar(w, fw * 1.2, 0, ty, 0.006);
  // center mullion in lower sash
  mkBar(fw * 0.8, h * (1 - upperFrac), 0, ty - h * (1 - upperFrac) / 2, 0.003);
  // muntin bars in upper sash
  const upH = h * upperFrac - fw * 1.6;
  for (let i = 1; i < barsUpper; i++) {
    const x = -w / 2 + (w / barsUpper) * i;
    mkBar(fw * 0.42, upH, x, h / 2 - fw * 0.6 - upH / 2 - fw * 0.55, 0.008);
  }
  mkBar(w - fw * 2, fw * 0.42, 0, h / 2 - h * upperFrac * 0.52, 0.008);
  const frameMesh = new THREE.Mesh(mergeGeometries(barGeos), frameMat);
  barGeos.forEach((g) => g.dispose());
  frame.add(frameMesh);

  // --- glass (two panes, slightly different tilt => broken reflections) ---
  const gU = new THREE.PlaneGeometry(w - fw * 1.6, h * upperFrac - fw * 1.4);
  gU.rotateX(0.004);
  gU.translate(0, h / 2 - (h * upperFrac) / 2 + fw * 0.2, fz - 0.02);
  const gL = new THREE.PlaneGeometry(w - fw * 1.6, h * (1 - upperFrac) - fw * 1.6);
  gL.rotateX(-0.005);
  gL.translate(0, ty - (h * (1 - upperFrac)) / 2 + fw * 0.3, fz - 0.025);
  const glassMesh = new THREE.Mesh(mergeGeometries([gU, gL]), glassMat);
  gU.dispose(); gL.dispose();
  frame.add(glassMesh);

  // --- cast stone sill ---
  const sill = new THREE.Mesh(new THREE.BoxGeometry(w + 0.16, 0.075, reveal + 0.09), sillMat);
  sill.position.set(0, -h / 2 - 0.035, -reveal / 2 + 0.05);
  sill.rotation.x = 0.06;

  // --- segmental brick arch above, half-proud of the facade ---
  let arch = null;
  if (arched) {
    arch = makeBrickArch(w + 0.1, archRise, 0.16, 0.22, archMat);
    arch.position.set(0, h / 2 - 0.015, 0.045);
  }

  g.add(box, frame, sill);
  if (arch) g.add(arch);
  g.userData.parts = { box, frame, sill, arch };
  return g;
}

/* segmental arch of soldier bricks over an opening */
export function makeBrickArch(span, rise, depth, thickness, mat) {
  const group = new THREE.Group();
  // circle through (-span/2,0),(span/2,0),(0,rise)
  const R = (span * span / 4 + rise * rise) / (2 * rise);
  const cy = rise - R;
  const a0 = Math.atan2(0 - cy, -span / 2);
  const a1 = Math.atan2(0 - cy, span / 2);
  const shape = new THREE.Shape();
  const steps = 24;
  for (let i = 0; i <= steps; i++) {
    const a = a0 + (a1 - a0) * (i / steps);
    const x = Math.cos(a) * R, y = cy + Math.sin(a) * R;
    if (i === 0) shape.moveTo(x, y); else shape.lineTo(x, y);
  }
  for (let i = steps; i >= 0; i--) {
    const a = a0 + (a1 - a0) * (i / steps);
    const x = Math.cos(a) * (R + thickness), y = cy + Math.sin(a) * (R + thickness);
    shape.lineTo(x, y);
  }
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false });
  geo.translate(0, 0, -depth / 2);
  const mesh = new THREE.Mesh(geo, mat);
  group.add(mesh);
  // voussoir joint lines (thin dark boxes fanned along the arc, merged)
  const rng = mulberry32(5);
  const n = Math.max(7, Math.round(span / 0.075));
  const jointGeos = [];
  for (let i = 0; i <= n; i++) {
    const a = a0 + (a1 - a0) * (i / n);
    const midR = R + thickness / 2;
    const x = Math.cos(a) * midR, y = cy + Math.sin(a) * midR;
    const jg = new THREE.BoxGeometry(0.008, thickness * 0.96, depth + 0.004);
    jg.rotateZ(a - Math.PI / 2 + (rng() - 0.5) * 0.01);
    jg.translate(x, y, 0);
    jointGeos.push(jg);
  }
  const joints = new THREE.Mesh(mergeGeometries(jointGeos), jointMat());
  jointGeos.forEach((g) => g.dispose());
  group.add(joints);
  return group;
}
let _jointMat = null;
function jointMat() {
  if (!_jointMat) _jointMat = new THREE.MeshStandardMaterial({ color: 0x9a9084, roughness: 0.95 });
  return _jointMat;
}

/* ============================================================
   VELUX-style roof window. Anchor: center, lying in roof plane
   (local +Y = roof normal, +Z = down-slope).
   ============================================================ */
export function makeVelux({ w = 1.14, h = 1.4, frameMat, glassMat, flashMat } = {}) {
  const g = new THREE.Group();
  // zinc flashing skirt around the window
  const skirt = new THREE.Mesh(new THREE.BoxGeometry(w + 0.17, 0.02, h + 0.2), flashMat);
  skirt.position.y = 0.028;
  // raised frame
  const frame = new THREE.Mesh(new THREE.BoxGeometry(w, 0.085, h), frameMat);
  frame.position.y = 0.075;
  // inner sash line
  const sash = new THREE.Mesh(new THREE.BoxGeometry(w - 0.10, 0.02, h - 0.10), frameMat);
  sash.position.y = 0.125;
  // glass
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.15, h - 0.17), glassMat);
  glass.rotation.x = -Math.PI / 2;
  glass.position.y = 0.132;
  // top hinge bar
  const hinge = new THREE.Mesh(new THREE.BoxGeometry(w - 0.06, 0.03, 0.09), frameMat);
  hinge.position.set(0, 0.13, -h / 2 + 0.09);
  g.add(skirt, frame, sash, glass, hinge);
  return g;
}

/* ============================================================
   GUTTER — half-round zinc profile + brackets.
   Runs along local X, anchor at center of the run.
   ============================================================ */
export function makeGutter(length, { radius = 0.075, mat, bracketMat } = {}) {
  const g = new THREE.Group();
  const pts = [];
  const segs = 12;
  for (let i = 0; i <= segs; i++) {
    const a = Math.PI + (i / segs) * Math.PI; // lower half circle, open top
    pts.push(new THREE.Vector2(Math.cos(a) * radius, Math.sin(a) * radius));
  }
  // outer bead (rolled lip)
  const shape = pts;
  const geo = new THREE.BufferGeometry();
  const positions = [], uvs = [], indices = [];
  const lSegs = Math.max(2, Math.round(length / 0.8));
  for (let j = 0; j <= lSegs; j++) {
    const x = -length / 2 + (j / lSegs) * length;
    for (let i = 0; i < shape.length; i++) {
      positions.push(x, shape[i].y, shape[i].x);
      uvs.push(j / lSegs, i / (shape.length - 1));
    }
  }
  const ring = shape.length;
  for (let j = 0; j < lSegs; j++) {
    for (let i = 0; i < ring - 1; i++) {
      const a = j * ring + i, b = a + 1, c = a + ring, d = c + 1;
      indices.push(a, b, c, b, d, c);
    }
  }
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  const gutter = new THREE.Mesh(geo, mat);
  gutter.material.side = THREE.DoubleSide;
  g.add(gutter);

  // rolled bead along outer lip
  const bead = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, length, 8), mat);
  bead.rotation.z = Math.PI / 2;
  bead.position.set(0, 0.004, radius);
  g.add(bead);

  // brackets
  const n = Math.max(2, Math.round(length / 0.7));
  for (let i = 0; i < n; i++) {
    const x = -length / 2 + (i + 0.5) * (length / n);
    const b = new THREE.Mesh(new THREE.TorusGeometry(radius + 0.008, 0.006, 6, 12, Math.PI), bracketMat);
    b.rotation.y = Math.PI / 2;
    b.rotation.x = Math.PI;
    b.position.set(x, 0.004, 0);
    g.add(b);
  }
  return g;
}

/* downspout. Anchor at the gutter outlet; the swan neck steps back by
   `neckOut` toward the wall (local -z), then the pipe drops `totalDrop`. */
export function makeDownspout(totalDrop, { radius = 0.045, mat, neckOut = 0.34 } = {}) {
  const g = new THREE.Group();
  const drop = 0.32;
  // outlet stub under the gutter
  const stub = new THREE.Mesh(new THREE.CylinderGeometry(radius * 1.18, radius, 0.15, 12), mat);
  stub.position.y = -0.075;
  // diagonal swan-neck back to the wall
  const dy = drop - 0.15;
  const diag = Math.hypot(neckOut, dy);
  const link = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, diag + 0.06, 10), mat);
  link.position.set(0, -0.15 - dy / 2, -neckOut / 2);
  link.rotation.x = -Math.atan2(neckOut, dy);
  // vertical pipe against the wall
  const pipeH = Math.max(0.4, totalDrop - drop);
  const pipe = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, pipeH, 12), mat);
  pipe.position.set(0, -drop - pipeH / 2, -neckOut);
  g.add(stub, link, pipe);
  // wall clips
  const nClips = Math.max(2, Math.floor(pipeH / 1.5));
  for (let i = 0; i < nClips; i++) {
    const clip = new THREE.Mesh(new THREE.TorusGeometry(radius + 0.007, 0.006, 6, 12), mat);
    clip.rotation.x = Math.PI / 2;
    clip.position.set(0, -drop - 0.25 - i * ((pipeH - 0.5) / Math.max(1, nClips - 1)), -neckOut);
    g.add(clip);
  }
  return g;
}

/* ============================================================
   CHIMNEY — brick stack with corbelled crown, concrete cap, pots
   Anchor at base center.
   ============================================================ */
function meterUVBox(geo, sx, sy, sz) {
  const uv = geo.attributes.uv;
  const dims = [[sz, sy], [sz, sy], [sx, sz], [sx, sz], [sx, sy], [sx, sy]];
  for (let i = 0; i < uv.count; i++) {
    const f = Math.floor(i / 4);
    uv.setXY(i, uv.getX(i) * dims[f][0], uv.getY(i) * dims[f][1]);
  }
  uv.needsUpdate = true;
  return geo;
}

export function makeChimney({ w = 0.75, d = 0.62, h = 1.6, brickMat, capMat, potMat } = {}) {
  const g = new THREE.Group();
  const stack = new THREE.Mesh(meterUVBox(new THREE.BoxGeometry(w, h, d), w, h, d), brickMat);
  stack.position.y = h / 2;
  const corbel = new THREE.Mesh(meterUVBox(new THREE.BoxGeometry(w + 0.09, 0.1, d + 0.09), w + 0.09, 0.1, d + 0.09), brickMat);
  corbel.position.y = h - 0.18;
  const cap = new THREE.Mesh(new THREE.BoxGeometry(w + 0.13, 0.07, d + 0.13), capMat);
  cap.position.y = h + 0.035;
  g.add(stack, corbel, cap);
  const rng = mulberry32(17);
  for (let i = 0; i < 2; i++) {
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.105, 0.32, 12), potMat);
    pot.position.set(-w / 4 + (i * w) / 2, h + 0.2, 0);
    pot.rotation.y = rng();
    g.add(pot);
  }
  return g;
}

/* stainless flue pipe with rain cap. Anchor at base. */
export function makeFlue({ h = 1.1, r = 0.09, mat } = {}) {
  const g = new THREE.Group();
  const pipe = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 14), mat);
  pipe.position.y = h / 2;
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.35, r * 1.6, 0.12, 14), mat);
  collar.position.y = 0.06;
  const capTop = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.5, r * 1.5, 0.035, 14), mat);
  capTop.position.y = h + 0.09;
  const capCone = new THREE.Mesh(new THREE.ConeGeometry(r * 1.1, 0.09, 14), mat);
  capCone.position.y = h + 0.14;
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.16, r * 0.16, 0.1, 8), mat);
  stem.position.y = h + 0.04;
  g.add(pipe, collar, capTop, capCone, stem);
  return g;
}

/* ============================================================
   VALLEY FLASHING — bent zinc strip along a valley line.
   pTop/pBottom are Vector3 valley endpoints; nA/nB the two
   adjoining roof-plane normals.
   ============================================================ */
export function makeValleyFlashing(pTop, pBottom, nA, nB, { width = 0.24, mat } = {}) {
  const dir = pBottom.clone().sub(pTop);
  const len = dir.length();
  dir.normalize();
  const g = new THREE.Group();
  for (const n of [nA, nB]) {
    const side = new THREE.Vector3().crossVectors(dir, n).normalize();
    // ensure the wing extends away from the other plane
    const other = n === nA ? nB : nA;
    if (side.dot(other) > 0) side.negate();
    const geo = new THREE.PlaneGeometry(len, width, Math.max(2, len / 0.8 | 0), 1);
    const mesh = new THREE.Mesh(geo, mat);
    const mid = pTop.clone().add(pBottom).multiplyScalar(0.5)
      .add(side.clone().multiplyScalar(width / 2 * 0.9))
      .add(n.clone().multiplyScalar(0.008));
    const m = new THREE.Matrix4().makeBasis(dir, n, new THREE.Vector3().crossVectors(dir, n).normalize());
    mesh.quaternion.setFromRotationMatrix(m);
    mesh.rotateOnAxis(new THREE.Vector3(1, 0, 0), Math.PI / 2 * 0); // plane already XY; orient below
    // PlaneGeometry lies in XY; we need X along dir, Y along side
    const basis = new THREE.Matrix4().makeBasis(dir, side, n);
    mesh.quaternion.setFromRotationMatrix(basis);
    mesh.position.copy(mid);
    mesh.material.side = THREE.DoubleSide;
    g.add(mesh);
  }
  return g;
}

/* ============================================================
   Dog-tooth / dentil decorative brick band (between floors and
   along gable rakes) — instanced small bricks set diagonally.
   ============================================================ */
export function makeDentilBand(length, { mat, brick = 0.07, gap = 0.055, depth = 0.06 } = {}) {
  const n = Math.max(2, Math.floor(length / (brick + gap)));
  const geo = new THREE.BoxGeometry(brick, brick, depth);
  const mesh = new THREE.InstancedMesh(geo, mat, n);
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, Math.PI / 4));
  const s = new THREE.Vector3(1, 1, 1);
  for (let i = 0; i < n; i++) {
    const x = -length / 2 + (i + 0.5) * (length / n);
    m.compose(new THREE.Vector3(x, 0, 0), q, s);
    mesh.setMatrixAt(i, m);
  }
  mesh.instanceMatrix.needsUpdate = true;
  return mesh;
}
