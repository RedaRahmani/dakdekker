/* SVG placeholder art generator for the before/after showcase — use this
   for any NEW project that doesn't have real photos yet:
     1. add the project slug + a silhouette variant to `projects` below
     2. node tools/gen-placeholder-art.mjs
     3. point images.{before,after} in src/data/projects.ts at the .svg files
   before = cool/desaturated grade, after = warm golden grade (same art
   direction the real photography follows). Real .webp photos replace the
   .svg 1-op-1 later (same folder, same layout, zero CLS).
   Photo import (crop/convert): tools/import-project-photos.mjs            */
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const OUT = '/home/dakdekker/public/images/projects';

/* per-phase palettes — the grade difference IS the story */
const grade = {
  before: {
    skyTop: '#8d9aab', skyBot: '#c2c9d1', glow: 'rgba(255,255,255,0.10)',
    far: '#7c8794', body: '#4c545e', roof: '#5a616b', roofHi: '#6d747f',
    trim: '#3d444d', accent: '#8a929d', ground: '#9aa3ad',
  },
  after: {
    skyTop: '#7fa3c9', skyBot: '#f3cf9e', glow: 'rgba(255,214,150,0.35)',
    far: '#94a0b0', body: '#584a41', roof: '#b85c33', roofHi: '#c96f42',
    trim: '#2e2a26', accent: '#e8b478', ground: '#c9b394',
  },
};

/* roofline silhouettes per project (800×500 canvas, ground at y=430) */
const silhouettes = {
  // stepped Amsterdam row: three gables
  rowhouse: (c, phase) => `
    <path d="M110 430 V250 L200 175 L290 250 V430 Z" fill="${c.body}"/>
    <path d="M100 258 L200 172 L300 258 L290 246 L200 186 L110 246 Z" fill="${c.roof}"/>
    <path d="M290 430 V270 L370 210 L450 270 V430 Z" fill="${c.body}" opacity="0.94"/>
    <path d="M282 276 L370 206 L458 276 L450 266 L370 218 L290 266 Z" fill="${c.roofHi}"/>
    <path d="M450 430 V240 L540 170 L630 240 V430 Z" fill="${c.body}" opacity="0.88"/>
    <path d="M442 248 L540 166 L638 248 L630 237 L540 178 L450 237 Z" fill="${c.roof}"/>
    ${phase === 'after' ? tileCourses(118, 188, 172, 60, c) : wear(150, 200, c)}
    <rect x="500" y="120" width="16" height="58" fill="${c.trim}"/>`,
  // flat-roof extension against a taller main house
  flatroof: (c, phase) => `
    <path d="M120 430 V180 H400 V430 Z" fill="${c.body}"/>
    <rect x="112" y="168" width="296" height="14" rx="3" fill="${c.trim}"/>
    <path d="M400 430 V300 H660 V430 Z" fill="${c.body}" opacity="0.92"/>
    <rect x="394" y="288" width="272" height="12" rx="3" fill="${phase === 'after' ? c.roof : c.roofHi}"/>
    ${phase === 'after'
      ? `<rect x="398" y="284" width="264" height="4" rx="2" fill="${c.accent}" opacity="0.9"/>`
      : `<path d="M430 300 q30 6 60 0 t60 0 t60 0" stroke="${c.trim}" stroke-width="3" fill="none" opacity="0.5"/>`}
    <rect x="170" y="220" width="52" height="74" rx="4" fill="${c.roofHi}" opacity="0.65"/>
    <rect x="260" y="220" width="52" height="74" rx="4" fill="${c.roofHi}" opacity="0.65"/>`,
  // 1930s: one big pitched roof, dormer + chimney
  thirties: (c, phase) => `
    <path d="M100 430 V280 L360 130 L620 280 V430 Z" fill="${c.body}"/>
    <path d="M84 290 L360 122 L636 290 L620 276 L360 140 L100 276 Z" fill="${c.roof}"/>
    <path d="M300 214 h120 v-44 l-60 -26 l-60 26 Z" fill="${c.roofHi}"/>
    <rect x="440" y="96" width="22" height="78" fill="${c.trim}"/>
    ${phase === 'after' ? tileCourses(120, 160, 236, 118, c) : wear(220, 210, c)}`,
  // pitched roof with a strong eaves/gutter line
  gutters: (c, phase) => `
    <path d="M130 430 V270 L390 150 L650 270 V430 Z" fill="${c.body}"/>
    <path d="M114 280 L390 142 L666 280 L650 266 L390 160 L130 266 Z" fill="${c.roof}"/>
    <rect x="116" y="276" width="270" height="10" rx="5" fill="${phase === 'after' ? c.accent : c.trim}" opacity="${phase === 'after' ? 0.95 : 0.55}"/>
    <rect x="394" y="276" width="270" height="10" rx="5" fill="${phase === 'after' ? c.accent : c.trim}" opacity="${phase === 'after' ? 0.95 : 0.55}"/>
    <rect x="150" y="286" width="8" height="144" fill="${phase === 'after' ? c.accent : c.trim}" opacity="${phase === 'after' ? 0.9 : 0.45}"/>
    ${phase === 'after' ? tileCourses(150, 172, 234, 96, c) : wear(240, 200, c)}`,
};

/* clean regular tile courses = the "fixed" look */
function tileCourses(x0, y0, w, n, c) {
  let s = '';
  for (let i = 0; i < 5; i++) {
    const y = y0 + i * 16;
    s += `<line x1="${x0 + i * 26}" y1="${y}" x2="${x0 + w + i * 20}" y2="${y - 4}" stroke="${c.accent}" stroke-width="2" opacity="0.35"/>`;
  }
  return s;
}
/* streaks + moss + a slipped tile = the "worn" look */
function wear(x, y, c) {
  return `
    <path d="M${x} ${y} l26 60 M${x + 60} ${y - 18} l20 52 M${x + 130} ${y + 6} l24 46" stroke="${c.roofHi}" stroke-width="7" opacity="0.5" stroke-linecap="round"/>
    <circle cx="${x + 40}" cy="${y + 40}" r="7" fill="#6d7a5e" opacity="0.55"/>
    <circle cx="${x + 165}" cy="${y + 18}" r="5" fill="#6d7a5e" opacity="0.45"/>
    <rect x="${x + 95}" y="${y + 30}" width="18" height="12" rx="2" fill="${c.trim}" transform="rotate(12 ${x + 104} ${y + 36})"/>`;
}

function svg(variant, phase) {
  const c = grade[phase];
  const label = phase === 'before' ? 'Voor' : 'Na';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" role="img" aria-label="Placeholder — ${label}">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${c.skyTop}"/><stop offset="1" stop-color="${c.skyBot}"/>
    </linearGradient>
  </defs>
  <rect width="800" height="500" fill="url(#sky)"/>
  <ellipse cx="${phase === 'after' ? 640 : 160}" cy="120" rx="220" ry="150" fill="${c.glow}"/>
  <path d="M0 340 L70 300 L140 335 L230 290 L320 330 L430 285 L540 325 L650 292 L740 322 L800 300 V430 H0 Z" fill="${c.far}" opacity="0.35"/>
  ${silhouettes[variant](c, phase)}
  <rect x="0" y="430" width="800" height="70" fill="${c.ground}" opacity="0.8"/>
  <g font-family="system-ui, sans-serif">
    <rect x="24" y="440" rx="12" width="${phase === 'before' ? 64 : 46}" height="26" fill="rgba(20,22,26,0.55)"/>
    <text x="${phase === 'before' ? 56 : 47}" y="458" font-size="13" font-weight="700" letter-spacing="1.5" fill="#fff" text-anchor="middle">${label.toUpperCase()}</text>
    <text x="776" y="486" font-size="11" fill="rgba(20,22,26,0.45)" text-anchor="end">placeholder — vervang door echte foto</text>
  </g>
</svg>`;
}

const projects = {
  'amsterdam-ceintuurbaan-dakpannen': 'rowhouse',
  'haarlem-kleverpark-epdm': 'flatroof',
  'utrecht-tuindorp-dakrenovatie': 'thirties',
  'den-haag-statenkwartier-dakgoot': 'gutters',
};

for (const [slug, variant] of Object.entries(projects)) {
  const dir = join(OUT, slug);
  await mkdir(dir, { recursive: true });
  for (const phase of ['before', 'after']) {
    await writeFile(join(dir, `${phase}.svg`), svg(variant, phase));
  }
  console.log('wrote', slug);
}
