/**
 * Typed content layer for roofora.nl — pages are generated from these
 * structures, never hardcoded. See roofora-blueprint.md for the source
 * of truth on architecture, keywords and conversion rules.
 */

export interface Faq {
  /** Question, question-form (used as H2/H3 and in FAQPage schema) */
  q: string;
  /** Direct answer, 40–60 words (AI-citation format, blueprint §5) */
  a: string;
}

export type ServiceCategory =
  | 'spoed'
  | 'renovatie'
  | 'materialen'
  | 'isolatie'
  | 'preventie'
  | 'detail';

export interface PriceIndication {
  min: number;
  max: number;
  /** e.g. 'per m²', 'per meter', 'per reparatie' */
  unit: string;
  note?: string;
}

export interface ProcessStep {
  title: string;
  text: string;
}

export interface Service {
  /** URL segment at root level: /{slug}/ — must equal the primary keyword */
  slug: string;
  name: string;
  category: ServiceCategory;
  primaryKeyword: string;
  /** Monthly search volume (Ahrefs, blueprint §2) — internal reference */
  volume: number;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  /** Short description for cards/grids */
  excerpt: string;
  usps: string[];
  processSteps: ProcessStep[];
  price: PriceIndication;
  /** First two render as question-H2 blocks in the body; rest in accordion */
  faqs: Faq[];
  /** Slugs of 2–3 sibling services (blueprint §1 rule 4) */
  related: string[];
  /** Slug under /kosten/ this service links to */
  kostenSlug: string;
  /** Which CTA banner variant fits the intent */
  cta: 'spoed' | 'plan';
  /** Priority from blueprint §2 */
  priority: 'P1' | 'P2' | 'P3';
}

export interface City {
  /** City part only; page lives at /dakdekker-{slug}/ */
  slug: string;
  name: string;
  region: string;
  /** ~150 words genuinely local copy (housing/roof stock) — blueprint §3 */
  intro: string;
  phone: string;
  phoneHref: string;
  coordinates: { lat: number; lng: number };
  faqs: Faq[];
  /** Slugs of nearby cities for internal linking */
  nearby: string[];
}

export interface Review {
  id: string;
  name: string;
  city: string;
  /** Service slug */
  service: string;
  rating: 4 | 5;
  text: string;
  /** ISO date */
  date: string;
}

export interface Material {
  id: string;
  name: string;
  /** 'm2' | 'm1' | 'stuk' */
  unit: 'm2' | 'm1' | 'stuk';
  unitLabel: string;
  min: number;
  max: number;
  note: string;
  /** Roof types this material applies to (calculator) */
  roofTypes: Array<'plat' | 'hellend'>;
}

export interface KostenExample {
  label: string;
  scope: string;
  price: string;
}

export interface KostenSection {
  h2: string;
  body: string[];
}

export interface KostenPage {
  /** URL: /kosten/{slug}/ */
  slug: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  /** Direct 40–60 word answer directly under the H1 (AI-citation) */
  directAnswer: string;
  /** Material ids from pricing.ts to render in the price table */
  materialIds: string[];
  priceTableCaption: string;
  factors: Array<{ title: string; text: string }>;
  subsidie?: { title: string; body: string[] };
  examples: KostenExample[];
  /** Extra long-form sections (fully written pages only) */
  sections: KostenSection[];
  faqs: Faq[];
  /** Related service slug */
  serviceSlug: string;
}

export interface Project {
  /** URL: /projecten/{slug}/ */
  slug: string;
  title: string;
  citySlug: string;
  cityName: string;
  street: string;
  year: number;
  serviceSlug: string;
  materials: string[];
  surface: string;
  duration: string;
  description: string[];
  reviewQuote: { text: string; name: string };
  /** Visual variant for the ProjectImage placeholder */
  imageVariant: 'pannen' | 'bitumen' | 'epdm';
  /**
   * Before/after fotopaar voor de showcase-slider. Conventie:
   * /public/images/projects/{slug}/{before,after}.webp — echte foto's,
   * geïmporteerd via tools/import-project-photos.mjs (crop + q82 webp).
   * Nieuw project zonder foto's? Genereer .svg placeholder-art met
   * tools/gen-placeholder-art.mjs en verwijs hiernaar; .svg en .webp
   * mogen per slot gemengd worden (SmartImage handelt beide af).
   */
  images?: { before: string; after: string };
  /** Uitgelicht in de homepage-showcase (max. één project) */
  featured?: boolean;
}
