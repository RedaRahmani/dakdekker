# Dakdekker Hero — self-assembling house animation

A photorealistic 3D animation of a classic Dutch brick house (modelled after the
reference photo: cross-gable, "H.W. 1911" wall dormer, red interlocking pan
tiles) that assembles itself piece by piece — with the **roof as the hero**:
~2,300 individually placed clay tiles cascade into place, followed by ridge
caps, zinc valleys, Velux, chimney, gutters and downspouts.

The WebGL canvas is **fully transparent** — no ground, no sky. Drop it on any
site background; only a soft contact shadow grounds the house.

## Run it

```bash
npm install
npm run dev        # Next.js dev server -> http://localhost:3000
npm run build      # production build
npm start          # serve the production build
```

## Use in your own Next.js site

Copy `components/HouseHero.jsx` and `lib/house/` into your project
(dependencies: `three`, `gsap`), then:

```jsx
import HouseHero from '@/components/HouseHero';

<section className="hero" style={{ position: 'relative', height: '100vh' }}>
  {/* your own background + copy here */}
  <div style={{ position: 'absolute', inset: 0 }}>
    <HouseHero quality="high" />   {/* 'med' for low-end devices */}
  </div>
</section>
```

Everything is procedural (brick, tiles, zinc — generated at load time), so
there are **no texture/model downloads**: first-load JS is ~103 kB plus lazy
three/gsap chunks.

## Behavior

- ~12.5 s cinematic assembly with a keyframed camera that arcs up over the
  roof as the tile cascade lands, then settles into the hero 3/4 view with a
  gentle idle drift (loops cleanly on a hero section).
- After assembly, visitors can **drag to orbit** slightly (auto-returns).
- Respects `prefers-reduced-motion` (shows the finished house instead).
- Pauses rendering when the tab is hidden or the section scrolls off-screen.
- `createHouseScene()` API: `seek(t)`, `play()`, `pause()`, `replay()`,
  `duration`, `dispose()`.

## Dev tooling (repo only, not shipped)

```bash
npm run preview                     # static preview at :8734 (no Next needed)
node tools/shot.mjs "0,6,12.6"      # deterministic screenshots at timeline times
node tools/shot.mjs "12.6" shots "cam=-2,11,14&look=-2,8.4,0" name   # debug camera
node tools/stats.mjs                # draw calls / triangle count
```

`preview.html?t=<seconds>` renders an exact frozen frame — that plus the shot
harness is how the animation was art-directed.

## Performance

- One `InstancedMesh` for all pan tiles, one for ridge caps (single draw call
  each); window assemblies merged per material.
- ~286 draw calls, ~400 k triangles at the final frame; shadow map 2048
  (`quality: 'med'` drops DPR + shadow resolution for mobile).
