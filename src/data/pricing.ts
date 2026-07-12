import type { Material } from './types';

/**
 * Indicatieve prijzen per materiaal (incl. btw en arbeid, prijspeil 2026).
 * Bron voor de /kosten/-tabellen én de PriceCalculator.
 * Blueprint §4: echte €/m²-tabellen — geen afbeeldingen van tabellen.
 */
export const materials: Material[] = [
  {
    id: 'bitumen',
    name: 'Bitumen (tweelaags)',
    unit: 'm2',
    unitLabel: 'per m²',
    min: 55,
    max: 90,
    note: 'Incl. arbeid en leislag-toplaag; overlagen vanaf €40 per m².',
    roofTypes: ['plat'],
  },
  {
    id: 'epdm',
    name: 'EPDM (rubber, naadloos)',
    unit: 'm2',
    unitLabel: 'per m²',
    min: 70,
    max: 110,
    note: '30–50 jaar levensduur; excl. sloop oude bedekking (€10–20 per m²).',
    roofTypes: ['plat'],
  },
  {
    id: 'dakpannen-beton',
    name: 'Betonnen dakpannen',
    unit: 'm2',
    unitLabel: 'per m²',
    min: 65,
    max: 90,
    note: 'Incl. panlatten, folie, arbeid en afvoer oude pannen.',
    roofTypes: ['hellend'],
  },
  {
    id: 'dakpannen-keramisch',
    name: 'Keramische dakpannen',
    unit: 'm2',
    unitLabel: 'per m²',
    min: 85,
    max: 120,
    note: '60–80 jaar levensduur; incl. panlatten, folie en arbeid.',
    roofTypes: ['hellend'],
  },
  {
    id: 'shingles',
    name: 'Dakshingles',
    unit: 'm2',
    unitLabel: 'per m²',
    min: 45,
    max: 75,
    note: 'Voor hellende (schuur)daken vanaf 15°; incl. onderlaag en arbeid.',
    roofTypes: ['hellend'],
  },
  {
    id: 'isolatie-binnen',
    name: 'Dakisolatie binnenzijde',
    unit: 'm2',
    unitLabel: 'per m²',
    min: 45,
    max: 80,
    note: 'Rd ≥ 3,5 incl. dampremmende laag en afwerking; vóór aftrek ISDE-subsidie.',
    roofTypes: ['hellend'],
  },
  {
    id: 'isolatie-buiten',
    name: 'Dakisolatie buitenzijde',
    unit: 'm2',
    unitLabel: 'per m²',
    min: 90,
    max: 130,
    note: 'Incl. nieuwe dakbedekking; alleen i.c.m. dakrenovatie.',
    roofTypes: ['hellend', 'plat'],
  },
  {
    id: 'isolatie-plat',
    name: 'Plat dak isoleren (warm dak)',
    unit: 'm2',
    unitLabel: 'per m²',
    min: 50,
    max: 85,
    note: 'Meerprijs bovenop nieuwe dakbedekking; vóór aftrek subsidie.',
    roofTypes: ['plat'],
  },
  {
    id: 'dak-vervangen-hellend',
    name: 'Compleet hellend dak vervangen',
    unit: 'm2',
    unitLabel: 'per m²',
    min: 120,
    max: 220,
    note: 'Incl. pannen, panlatten, folie, loodwerk en afvoer; excl. constructieherstel.',
    roofTypes: ['hellend'],
  },
  {
    id: 'dak-vervangen-plat',
    name: 'Compleet plat dak vervangen',
    unit: 'm2',
    unitLabel: 'per m²',
    min: 90,
    max: 160,
    note: 'Incl. nieuwe bedekking, randafwerking en afvoer; excl. isolatie.',
    roofTypes: ['plat'],
  },
  {
    id: 'dakgoot-kunststof',
    name: 'Kunststof dakgoot',
    unit: 'm1',
    unitLabel: 'per meter',
    min: 45,
    max: 60,
    note: 'Incl. beugels, montage en afvoer oude goot.',
    roofTypes: ['hellend', 'plat'],
  },
  {
    id: 'dakgoot-zink',
    name: 'Zinken dakgoot',
    unit: 'm1',
    unitLabel: 'per meter',
    min: 65,
    max: 95,
    note: '30–50 jaar levensduur; incl. beugels en montage.',
    roofTypes: ['hellend', 'plat'],
  },
  {
    id: 'dakkapel-renovatie',
    name: 'Dakkapel renoveren',
    unit: 'stuk',
    unitLabel: 'per dakkapel',
    min: 1500,
    max: 5500,
    note: 'Van nieuw boeiwerk en zijwangen tot compleet nieuw dak en zink.',
    roofTypes: ['hellend'],
  },
];

export function getMaterial(id: string): Material | undefined {
  return materials.find((m) => m.id === id);
}

/** Materialen die de calculator per daktype aanbiedt */
export const calculatorMaterials: Record<'plat' | 'hellend', string[]> = {
  plat: ['bitumen', 'epdm', 'dak-vervangen-plat', 'isolatie-plat'],
  hellend: ['dakpannen-beton', 'dakpannen-keramisch', 'shingles', 'dak-vervangen-hellend', 'isolatie-binnen'],
};

export function formatEuro(n: number): string {
  return `€ ${n.toLocaleString('nl-NL')}`;
}

/** Indicatieve bandbreedte voor een oppervlak, afgerond op €50 */
export function estimateRange(materialId: string, area: number): { min: number; max: number } | null {
  const m = getMaterial(materialId);
  if (!m || !area || area <= 0) return null;
  const round50 = (v: number) => Math.round(v / 50) * 50;
  if (m.unit === 'stuk') return { min: m.min, max: m.max };
  return { min: round50(m.min * area), max: round50(m.max * area) };
}
