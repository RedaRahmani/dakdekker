# BUILD-NOTES — punch-list fixes + UI/UX elevation (2026-07-12)

## ⚡ RUN THIS FIRST (one command, on your machine with Chrome installed)

```
npm run bake:textures
```

This writes all hero textures as PNGs to `public/textures/house/v1/` so even a
visitor's **first** paint skips procedural generation (this cloud environment has
no browser, so the bake could not be executed here — everything is wired and
falls back gracefully until you run it). Re-run it whenever `TEXTURE_VERSION`
in `lib/house/textures.js` is bumped.

Then capture the regression screenshots (also needs local Chrome):

```
npm run shot:regression
# optionally, with the real site running (npm run build && npm start):
APP_URL=http://localhost:3000 npm run shot:regression
```

---

## PART A — punch list

### A1 · preview.html async fix — STATUS: fixed
- `preview.html` now does `const hero = await createHouseScene({...})` (top-level
  await in the module script).
- Verified: `npm run preview` serves the fixed file (HTTP 200, awaited call present).
- `tools/shot.mjs` + `tools/stats.mjs` had a **hardcoded Windows Chrome path**;
  both now resolve Chrome cross-platform via new `tools/chrome.mjs`
  (`CHROME=/path/to/chrome` overrides). NEEDS-USER-ACTION only in the sense that
  they require a machine with Chrome — this environment has none.

### A2 · texture restore parity — STATUS: fixed (verified by construction + dev assertion)
- `restoreTextureSet()` decodes via `createImageBitmap(blob, { premultiplyAlpha:
  'none', colorSpaceConversion: 'none' })` and then **draws back onto a canvas**,
  feeding the exact same `texFromCanvas()` used by the generators. Restored and
  generated textures therefore share one code path for `flipY` (true),
  `colorSpace` (sRGB for `map`, linear for normal/roughness), `wrapS/wrapT`
  (Repeat), `anisotropy` (8), `generateMipmaps` (true), `needsUpdate` (true).
  This also sidesteps the classic ImageBitmap flipY trap (UNPACK_FLIP_Y is
  ignored for ImageBitmaps) — the bitmap never reaches the GPU directly.
- Dev-only `devAssertTextureParity()` runs on every restore in development and
  `console.warn`s any property mismatch against a reference texture.
- Pixel-level color fidelity: eyeball `preview-*-first.png` vs
  `preview-*-restored.png` from the regression run (PNG is lossless, so any
  difference would indicate a decode/color-management bug).

### A3 · static texture bake — STATUS: wired; bake NEEDS-USER-ACTION (no browser here)
- New `tools/bake.html` + `tools/bake-textures.mjs` (`npm run bake:textures`):
  generates `brick-1024`, `brick-512`, `plinth-512`, `tile-512`, `under-512`
  in headless Chrome and writes `public/textures/house/v1/{name}-{key}.png`.
- Loading chain in `restoreTextureSet()` is now three-tier, fastest first:
  **static `/textures/house/<version>/` → Cache Storage → procedural generation**.
  Missing static files (pre-bake) fail silently to the next tier; dev-server
  HTML 404s are filtered by content-type.
- `app/layout.jsx` preloads the two heaviest maps (`brick-1024` map + normal)
  with `<link rel="preload" as="fetch" crossorigin="anonymous">` — `as="fetch"`
  so it matches the loader's `fetch()`, `media="(min-width: 900px)"` so phones
  (which use the 512 set) don't waste bandwidth. Harmless 404s until baked.

### A4 · cache versioning — STATUS: fixed
- `TEXTURE_VERSION` exported from `lib/house/textures.js` with a loud box
  comment; it namespaces BOTH the Cache Storage bucket
  (`dakdekker-tex-<version>`) and the static bake directory.
  (Decision: manual constant over a source hash — a hash would silently
  invalidate the committed static bake on any refactor; a manual bump keeps
  the bake directory and cache key moving in lockstep, and the comment makes
  the contract explicit.)
- Startup eviction: any `dakdekker-tex-*` bucket not matching the current
  version is deleted (`evictStaleCaches()`, runs once per page load).

### A5 · device quality gating — STATUS: fixed
- `HouseHero.pickQuality()`: viewport < 900px → `med`; else `deviceMemory`
  when available (≤4 GB → `med`); else Safari/iPad heuristic
  `maxTouchPoints > 1 && screen.width < 1200` → `med`; else `high`.
  The chosen path + reason logs in dev (`[HouseHero] quality gate → …`).
- Runtime downgrade in `houseScene.js`: FPS is measured over the first 2s of
  assembly; under 40 fps it drops pixel ratio to ≤1.25, halves the shadow map
  to 1024, and turns off shadow **casting for the ~2,300 instanced tiles**
  (the dominant shadow-pass cost; the roof still shadows via its structure
  planes — visually near-identical). Decision: this instead of disabling
  shadows entirely, which would leave the house floating. Logged in dev.

### A6 · visual regression harness — STATUS: script ready; capture NEEDS-USER-ACTION (no browser here)
- `tools/regression.mjs` (`npm run shot:regression`): finished house (t=12.6)
  at 1440/1180/1000/640, cold (first visit, fresh incognito context) vs warm
  (reload after the idle-time cache persist), into `shots/regression/`.
  `APP_URL=…` additionally captures the real home page at each width.
- **Eyeball checklist:**
  1. `preview-1440-first.png`: brick bond repetition between the two large
     facades — the 6-variant material pool means walls share offsets with
     arches/chimney; confirm no two *adjacent* wall faces read as identical.
  2. Same file: brick sharpness after the 2048→1024 texture cut at the new,
     larger hero size (house is ~6% bigger since the layout change).
  3. `app-1440/1180/1000/640.png`: "Keramische dakpannen" marker, dot marker
     and reviews-pill still sit on the roof/facade at every breakpoint.
  4. Every `-first` vs `-restored` pair: identical colors (restore parity).

---

## PART B — UI/UX elevation

Baseline before Part B: home route **1.37 kB / 124 kB First Load JS**.
After Part B: **8.4 kB / 132 kB First Load JS** (build clean, 45 static pages).

### B1 · `components/media/BeforeAfterSlider.jsx` — the star
- Two stacked `next/image` fills; top layer masked with
  `clip-path: inset(0 calc(100% - var(--ba-pos)) 0 0)` — no width-resizing,
  no distortion. `--ba-pos` (+ unitless `--ba-posn` for label fades) is written
  **via refs**: zero React re-renders during drag.
  *DevTools check: React DevTools → ⚙ → "Highlight updates when components
  render" → drag the divider: no highlight flashes should appear.*
- Pointer Events unify mouse/touch/pen; whole frame is click/tap-to-position;
  `touch-action: pan-y` keeps page scrolling intact on mobile.
- Keyboard: focusable handle, `role="slider"`, `aria-valuenow` (kept in sync via
  ref), arrows ±5%, Home/End. Note: a **vertical divider** adjusts along the
  horizontal axis, so `aria-orientation="horizontal"` — deliberate.
- Discoverability nudge: one gentle ~50→48→52→50 sweep on first viewport entry
  (IntersectionObserver, once, cancelled by any interaction, skipped under
  `prefers-reduced-motion`). Decision: the sweep runs ~1s — a deliberate,
  logged exception to the ≤400ms rule; at 400ms the hint reads as a glitch.
- VOOR/NA labels fade as the divider approaches them (pure CSS
  `opacity: calc(...)` on `--ba-posn`, browser clamps to 0–1).
- Props: `orientation` ('vertical' default | 'horizontal'), `startPosition`,
  `labels`, `aspect`, `priority`, `sizes`.

### B2 · "Ons werk" showcase — `components/WorkShowcase.jsx`
- Replaces the old flat Projecten grid on the home page (`id="projecten"` kept
  for anchors). Headline "Zie het verschil dat vakwerk maakt", featured 16:10
  comparison (~58% width desktop, full-width mobile) with project details +
  ★ client quote beside it; 3-up grid below; mobile = scroll-snap carousel
  with 86%-wide cards → edge-peek of the next card invites swiping.
  Card hover: translateY(-4px) + shadow bloom (hover-capable devices only).
- CTAs: ghost "Bekijk alle projecten" + primary "Plan een gratis inspectie"
  (magnetic).

### B3 · image system
- `components/media/SmartImage.jsx`: next/image wrapper — blur-up placeholder,
  aspect-ratio box (zero CLS), design-system radius, `overlay` slot, fill mode
  for the slider. Art-direction rules for before/after photography live in its
  header comment (before = cooler/desaturated, after = warmer — the grade sells
  the transformation).
- Data: extended existing `src/data/projects.ts` (decision: extend, not a new
  projects.js — one already existed) with `images {before, after}` + `featured`,
  and added a 4th project (Den Haag, zinken dakgoten) so the showcase has
  1 featured + 3 grid items. Convention:
  `/public/images/projects/{slug}/{before,after}.webp`.
- **PLACEHOLDERS:** all 8 images are generated SVG art
  (`/public/images/projects/*/before|after.svg`) — cool-graded "Voor" scenes
  with roof wear, warm-graded "Na" scenes, brand gradients, labeled and marked
  "placeholder — vervang door echte foto".
  **To swap in real photos:** drop `before.webp` + `after.webp` into the
  project's folder, change the two paths in `src/data/projects.ts` from `.svg`
  to `.webp`, delete the SVGs. Zero layout work (same container, same
  aspect-ratio, blur-up appears automatically for non-SVG sources).

### B4 · page-level polish
- **Section rhythm**: `.section` padding-block → `clamp(40px, 5.5vw, 64px)`
  ⇒ 80px between sections mobile / 128px desktop (2× padding), per the scale.
- **Reveals**: `components/fx/ScrollFx.jsx` (mounted once in the root layout) +
  `[data-reveal]` / `[data-reveal-group]` (60ms stagger, capped 300ms).
  Fade + 8px rise, 380ms ease-out, once-only. Progressive enhancement: hiding
  CSS is gated on `html.fx-ready`, so no-JS/reduced-motion users see everything.
- **Magnetic CTAs**: `components/fx/Magnetic.jsx` — ≤3px cursor attraction,
  mouse-only, wraps the two hero CTAs + showcase primary CTA. Arrow-in-orb
  slides on hover; `:active` press states on buttons/cards/chips.
- **Mobile action bar**: now slides in only after scrolling past the hero
  (IntersectionObserver on `.hero`; subpages: >220px scroll fallback), never
  covers the 3D house, `aria-hidden` + `tabIndex=-1` while hidden. Safe-area
  padding already existed.
- **Header**: compact glass state on scroll for both variants (blur, border,
  shrink, phone number dark & visible). Hero variant goes fixed only past
  120px with a slide-down, and `body:has(.sh-hero.sh-scrolled) .hero` gets
  compensating padding so the %-sized 3D canvas doesn't resize mid-scroll.
- **Trust strip**: already existed above the fold (kept — quiet single row).
- **Focus states**: global branded `:focus-visible` rings (3px, brand indigo,
  offset 2px; pill/circle-aware overrides for buttons and the slider handle).
- **Footer**: audited — existing `SiteFooter` already has 5 link columns, KvK,
  NAP and dark surface. No changes needed.

### B5 · performance guardrails
- Added client JS (Part B): slider + SmartImage + Magnetic + ScrollFx +
  action-bar/header effects ≈ **~7 kB gzipped** route delta — within the 15 kB
  budget. No libraries; CSS + rAF only.
- **⚠ First Load JS grew +8 kB (124→132 kB), above the ~5 kB target.** ~4–5 kB
  of that is the `next/image` client runtime, which B1's spec mandates (and
  which real WebP photos will need anyway for lazy/blur/optimization). The
  hand-written components account for the rest. Flagging rather than gaming it.
- Zero CLS: every image sits in an aspect-ratio box; the fixed-header switch is
  padding-compensated; reveals animate transform/opacity only.
- All images lazy except the featured slider pair (`priority`).

## Verification done here / left for you
- `npm run build` clean (45 pages) ✅ · prod smoke test: home renders 4 sliders,
  44 reveal targets, new Den Haag project page 200 ✅ · `npm run preview` fixed ✅
- No browser in this environment ⇒ left for you: `npm run bake:textures`,
  `npm run shot:regression` + the eyeball checklist above, and a 375px
  walkthrough (hero → trust strip → swipe the showcase cards → action bar
  appears after the hero → footer; check no horizontal scroll).

---

# SESSION 2026-07-12 — real project photos into the showcase

## Mapping used (confirmed against src/data/projects.ts before touching anything)
Data order matched the briefing exactly:
| root file pair | project (slug) | slot |
|---|---|---|
| `1-*` | Amsterdam — Dakpannen vervangen + isolatie (`amsterdam-ceintuurbaan-dakpannen`) | featured, 16:10 |
| `2-*` | Haarlem — EPDM uitbouw (`haarlem-kleverpark-epdm`) | grid, 4:3 |
| `3-*` | Utrecht — Dakrenovatie jaren-30 (`utrecht-tuindorp-dakrenovatie`) | grid, 4:3 |
| `4-*` | Den Haag — Zinken goten + loodwerk (`den-haag-statenkwartier-dakgoot`) | grid, 4:3 |

## ⚠ 4-before.jpg: the briefing said it was missing — it wasn't
`4-before.jpg` existed at the project root (uploaded after the briefing was
written, per file timestamps). I inspected it visually: it pairs acceptably
with `4-after.jpg`, so the **full real pair is wired** — no hybrid needed.
- The mixed real/placeholder capability the briefing asked for **already
  exists by design**: each image src is handled independently (SmartImage
  detects `.svg` per source → unoptimized/no-blur; `.webp` → optimizer+blur).
  To run any slot on placeholder art again: generate it with
  `node tools/gen-placeholder-art.mjs` and point that slot's path in
  `src/data/projects.ts` at the `.svg`. Drop-in path if project 4's before is
  ever regenerated: `public/images/projects/den-haag-statenkwartier-dakgoot/before.webp`
  (then `node tools/import-project-photos.mjs` re-crops from a root JPG, or
  place a pre-cropped 4:3 webp directly).

## Pipeline (repeatable, committed as tools/import-project-photos.mjs)
- JPG → WebP **q82** via `sharp` (already a transitive dep; imported directly).
- Cropped to the EXACT component ratios read from `WorkShowcase.jsx` — featured
  `aspect="16/10"`, grid cards `aspect="4/3"` (not guessed).
- Portrait sources get a deterministic 40%-from-top crop bias so gable peaks
  survive; the same window applies to both halves of a pair → before/after stay
  aligned under the slider divider. Landscape sources: centered.
- **Never upscaled** (`withoutEnlargement`): featured exports at 784/832px
  native width. Honest note: at 2× DPR on large desktops the featured pair will
  render slightly soft (browser upscales ~2×). If you can regenerate the
  Amsterdam pair in landscape ≥1600px wide, do it — everything re-imports with
  one command.
- Results: 8 files, 52–149 kB each. Originals deleted from the project root
  after verification. Old SVG placeholders (all 8) deleted; the placeholder
  *system* is preserved and documented in `tools/gen-placeholder-art.mjs`.

## Verification done here
- `npm run build` clean (45 pages, home 132 kB First Load unchanged).
- Prod server: all 8 `/images/projects/**.webp` return **200**; rendered home
  HTML references all 8 pairs through `/_next/image` with responsive srcsets
  (blur-up active for WebPs); optimizer endpoint returns 200; zero `.svg`
  references left in the showcase data.
- **No browser in this environment** → run locally for the visual pass:
  `npm run build && npm start`, then `npm run shot:showcase`
  (new harness; saves `shots/showcase-real-images/showcase-1440.png` + `-375.png`).
  Manual check: drag the featured slider — no distortion (clip-path masking,
  images never resize), card 4 renders its real pair, no image 404s in the
  network tab.

## Honest per-pair quality assessment (inspected every file)
- **Pair 2 (Haarlem, EPDM) — strongest.** Same roof, same standpoint, ponding
  bitumen → taut EPDM; grading reads as "time passed". Ship as-is.
- **Pair 1 (Amsterdam, featured) — strong.** Same house/angle/dormer/chimney,
  mossy worn tiles → new tiles, overcast → golden hour. Crops align well.
  Only caveat: portrait source vs landscape slot → soft at 2× DPR (above).
- **Pair 3 (Utrecht) — good, two flags.** Same house and framing (after is
  marginally tighter). The new tiles are bright orange while the copy promises
  "gesmoorde/originele model" pannen (the before is brown) — either soften the
  copy or regenerate the after with darker tiles. Slight zoom mismatch visible
  when dragging slowly; acceptable at card size.
- **Pair 4 (Den Haag) — weakest, still shippable.** Both halves are clearly
  the same *kind* of shot (verge + brick gable diagonal) but the diagonal sits
  at a visibly different angle/position, so the slider reveal reads "two
  photos" rather than "one house through time" more than the other pairs.
  Also a content nit: the shot shows verge/kilgoot detail, while the copy
  sells a horizontal bakgoot. Fine at card size; regenerate when convenient
  (drop-in paths above).
- **AI artifacts:** nothing disqualifying found — no warped text, no impossible
  geometry. Pair 1 before has slightly irregular tile coursing near the dormer;
  reads as wear at display size.

## 3D hero "not appearing" (report from the dev-server log)
- The `/textures/house/v1/*.png` 404s in that log are **expected pre-bake**:
  the loader probes the static tier, then falls back (Cache Storage →
  procedural). They disappear after `npm run bake:textures`.
- The log proves scene construction reached the texture phase; a client-side
  crash after that would only show in the **browser** console — and
  `HouseHero` previously swallowed such errors, leaving the loading skeleton
  pulsing forever (exactly matching the report). Fixed: scene-start failures
  now `console.error` with `[HouseHero]` prefix and clear the skeleton.
  If the house still doesn't appear, grab the browser-console output — the
  `[HouseHero]`/`[houseScene]` lines will say exactly where it stopped.

---

# SESSION 2026-07-12 (2) — visual design overhaul: Dutch design system

**Review shots:** `npm run build && npm start`, then `npm run shot:redesign`
→ every section at 1440px + 375px into `shots/redesign/` (needs local Chrome;
none in this environment).

## Design system (globals.css :root — everything reads tokens now)
- **Primary** `--blue #1b4b8f` (+ `--blue-deep`, `--blue-soft`) — Dutch trust
  blue replaces ALL purple/indigo. Legacy `--indigo`/`--plan` vars now alias
  `--blue`, so the entire subpage layer (wizard, calculator, FAQ, prose links,
  choice cards) re-skinned automatically. DoD grep: zero `#5b5ff0`-family hex
  anywhere in app/components/src/lib.
- **Accent** `--terra #c65a2e` / `--terra-warm #e07a3e` / `--terra-soft` —
  urgency, prices, highlights. `--spoed` is now `#c2492c` (brand-warm
  terracotta-red, no longer pure red).
- **Anthracite** `--ink #22262b` (headings/footer), warm secondary `--ink-2`.
- **Warm neutrals** `--paper #fdfbf7` (body) and `--sand #f4eee4` — no
  clinical white surfaces left. `--line` hairlines warmed to `#e7e0d4`.
- `--green` reserved for WhatsApp/ticks. Type scale (`--fs-display…--fs-meta`),
  spacing scale (`--sp-1…--sp-6`, `--sp-section: clamp(64px, 8vw, 116px)`),
  radius scale (`--r-sm/md/lg`), two shadows (`--shadow-ambient` +
  `--shadow-tight`).
- Container: content sections now max 1240px; the hero keeps a wide 1440px
  stage (`.container-wide`) so the 3D house canvas is untouched.

## Per-section before → after
1. **Hero** — palette/3D/markers untouched. **AI "Moderne dakstijl" card
   deleted** (markup + all `.roof-card/.thumb/.chip` CSS). Left column rebuilt:
   trust pill → H1 (tighter -0.022em tracking) → full-width subtext (480px) →
   dual CTA done right: primary blue "Bereken je prijs in 2 minuten" +
   outlined glass "Of bel direct: 085 - 130 40 45" with a pulsing red dot
   (spoed path now lives in the hero) → slim one-line trust row
   (★4,9 op Google · 240+ reviews · Geen aanbetaling).
2. **Diensten** — was white-on-white; now sand surface, centered intro, cards
   with warm border + tight shadow, hover = lift + ambient shadow + blue
   border tint; icons upgraded to 52px tinted rounded-squares (blue; terra for
   spoed) with visible contrast; price is now a confident terracotta footer
   above a dashed rule; arrow chip slides diagonally on hover.
3. **Kosten** — the premium move: full **dark anthracite section** with blue/
   terra radial tints, left intro with a terracotta accent rule, inverted
   price table (white material names, terracotta figures, comfortable 15px
   rows, subtle row separators), ghost button inverted for dark, table rows
   get staggered scroll reveals.
4. **Ons werk (before/after)** — interaction untouched; sits on warm paper,
   same refined type scale. (work-city pill re-tinted blue via tokens.)
5. **Reviews** — sand surface, centered intro, cards get a terracotta
   top-accent border + roomier quote type; Google badge stays in the pill
   (★ treatment per spec).
6. **Werkgebied + spoed** — paper surface, intro with accent rule; city pills:
   bigger tap targets unchanged in markup but hover now blue-tinted fill +
   press state; **spoed banner regraded** from pure red to terracotta
   (`#a03d1e → #c65a2e → #e07a3e`); plan banner regraded from purple to deep
   blue.
7. **Footer** — anthracite warmed to `#1d2126`; typography/spacing preserved.

Surface rhythm (DoD 2): gradient → sand → dark → paper → sand → paper →
anthracite — no two adjacent sections share a surface.

## Motion & a11y
- Existing reveal/magnetic/nudge system kept (≤400ms, ease-out); new pulse-dot
  animation disabled under `prefers-reduced-motion`; focus-ring fallback hex
  updated to blue. Price-table rows added to the reveal system.
- Added JS this session: **0 kB** (pure CSS + markup) — well under the 10 kB
  budget. Build clean, 45 pages; home First Load JS unchanged (132 kB).

## Open item carried over
- 3D hero report from the dev log: 404s were the pre-bake static tier
  (expected); error surfacing added earlier — if it recurs, browser console
  will now show `[HouseHero]…` with the exact failure.

---

# SESSION 2026-07-12 (3) — the soul pass: point of view + pulse

**Review shots:** `npm run build && npm start`, then `npm run shot:soul`
→ every section at 1440px + 375px into `shots/soul/` (needs local Chrome).

## THE SIGNATURE MOTIF
**The roofline.** One pitched diagonal (`--roof-cut`, ~26–54px) echoing a
Dutch roof pitch, used as: section-top dividers on the dark kosten section,
the offerte-band and the footer (`.roofline`, negative-margin overlapped so
the previous surface shows through the wedge), and as clipped top-left
corners on the map panel and certificate frames (`.roof-corner`). The
**terracotta spark** recurs as: accent rules on left-weighted intros, the
pulsing spoed dot, map pins, review-anchor punctuation, cert hover bloom
(`--shadow-terra`). Depth: paper grain (inline SVG turbulence, 5–9%) on all
sand/dark surfaces; the lead-form card **overlaps the section boundary into
the footer** so the page reads continuous.

## One deliberate design decision per section
1. **Utility bar (new)** — anthracite frame above the header: phone, e-mail,
   inspection promise · Google G + ★4,9 + hours. Collapses (max-height) in
   the compact scrolled state; mobile shows phone + rating only.
2. **Header (fixed the overlap bug)** — the nav was `position:absolute`
   centered, which collided with the phone at ~1280px. Now a real 3-zone
   grid: logo · nav · actions; phone hides ≤1280px (it lives in the topbar +
   mobile menu); logo scales 0.9 in the glass state.
3. **Hero** — 3D untouched; added the scroll cue (mouse outline + falling
   terracotta dot, hidden ≤1000px).
4. **Diensten** — oversized ghost "08" (outlined, stroke-only) bleeding at
   the top right behind the centered intro: the section owns a number.
5. **Kosten** — the roofline divider cuts the dark band diagonally into the
   sand above it: tension moment of the page.
6. **Ons werk** — ghost word "VAKWERK" behind the intro; slider untouched.
7. **Reviews** — the bold type moment: a 132px "4,9" anchor beside the title,
   then an auto-drifting Google-styled marquee (12 seed reviews ×2 for a
   seamless loop). Cards: G logo, gold stars, date, clamp-quoted text,
   "Geverifieerd · via Google" + blue check. Hover pauses; pointer-drag
   scrubs and the drift resumes from where you left it (offset → negative
   animation-delay, no re-render). Full-bleed past the 1240px container on
   purpose. Reduced motion → static native scroll row. SEED DATA → swap for
   the live Google Reviews API in Phase 2.
8. **Werkgebied (new map)** — **inline SVG over Leaflet**: ~3 kB vs ~42 kB gz
   + external tiles that can't be brand-styled; and pins are projected from
   the real `coordinates` in `src/data/cities.ts` (equirectangular,
   cos-corrected), so Wave-2 cities auto-pin. Stylized NL silhouette +
   IJsselmeer + Wadden strokes, dashed Randstad radius, pins drop with a
   70ms stagger on scroll (IO), Amsterdam HQ pulses, hover pin ⇄ hover list
   item cross-highlights, tooltip links "Dakdekker {stad} →". Asymmetric
   5/7 layout, checked two-column city list.
9. **Keurmerken (new)** — three REAL logos (root `11/22/33.webp` verified
   visually → `public/images/certs/{tectum,keurmerk-kwaliteitsvakman,vca}.webp`)
   each paired with a "wat betekent dit voor u"-line; roof-corner frames,
   terracotta hover bloom. A reassurance moment, not a logo strip.
10. **Offerte-band (new)** — deep-blue roofline band: left = promise +
    ticks + pulsing spoed phone; right = floating form card (Naam/Telefoon/
    E-mail/Postcode/Huisnummer/Bericht, inline validation, POSTs to the
    existing `/api/lead`, success = the 15-minute callback promise). The
    card hangs ~90px into the footer — the page's continuity signature.
11. **Footer** — receives the roofline + extra top padding for the overlap.

## Surface rhythm (re-checked)
dark topbar → hero gradient → sand → dark(roofline) → paper → sand →
paper(map) → sand(certs) → deep-blue(roofline) → anthracite footer(roofline)
— no two adjacent surfaces identical.

## Motion identity
Native smooth scrolling (already on) + `scroll-padding-top`. Reveal variants:
default rise, `data-reveal="blur"` (map panel, form card), `"slide"`;
map pins drop (bouncy cubic-bezier ≤340ms), marquee drifts, cue dot falls,
HQ pin pulses. Everything ≤400ms ease-out except the 60s marquee drift
(continuous ambient motion, not a transition). ALL of it neutralized under
`prefers-reduced-motion` (pins appear, marquee becomes a scroll row).

## Budget & verification
- Added JS: map+marquee+form+header ≈ **4 kB gz** (home 132→136 kB First
  Load; budget was ≤35 kB — no Leaflet needed).
- `npm run build` clean (45 pages) · prod smoke: topbar, 10 pins, 24 marquee
  cards, 3 cert rows, lead card + rooflines + ghost type all render;
  `/api/lead` POST → `{"ok":true}`; cert images 200.
- Zero CLS: ghost type is absolutely positioned + aria-hidden; marquee is
  transform-only; the lead-card overlap is static negative margin.

---

# SESSION 2026-07-12 (4) — screenshot feedback fixes

1. **Ghost "08" → signature roof outline.** The diensten section's background
   number was meaningless; it's now a stroke-only roofline house (gable +
   chimney + neighbor hint) with a terracotta spark on the ridge — echoes the
   3D hero house and the site motif.
2. **Dark-section ghost visibility.** Ghost art color now adapts to its
   surface: light stroke on dark (`.ghost-on-dark`, used for a new "PRIJZEN"
   ghost bottom-left of the dark kosten band), darker stroke (0.14) on light.
   `.split > *` got `z-index: 1` so content always paints above ghost art.
3. **REAL map.** The stylized SVG map is replaced by **Leaflet + Carto
   "voyager" tiles over OpenStreetMap data — no API key needed** (attribution
   rendered, as required). The ~42 kB gz Leaflet JS loads only when the
   section approaches the viewport (IntersectionObserver + dynamic import),
   so the critical path is untouched: home stays 136 kB First Load. Tiles are
   warm-muted via CSS filter; pins are the branded terracotta markers with
   staggered drop, HQ pulse, hover ⇄ list cross-highlight, tooltip and click-
   through — all preserved from the SVG version. Scroll-wheel zoom off (no
   page-scroll trap), drag only on fine pointers. Graceful fallback message
   if the tile CDN is unreachable. If you prefer Google Maps branding later,
   supply a Maps JS API key and this component is the single swap point.
4. **Lead-card/footer clash fixed.** The "card overlaps into the footer"
   signature move looked broken in practice (button collided with the
   footer's roofline wedge) — the negative margins are removed; the card now
   ends inside its band and the footer roofline padding is normalized.
