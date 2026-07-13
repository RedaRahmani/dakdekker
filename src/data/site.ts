/**
 * Global site config — single source for NAP data, schema.org fields
 * and conversion promises. Phone numbers are placeholders until the
 * tracked numbers per channel are provisioned (blueprint §8).
 */

export const site = {
  name: 'Roofora',
  legalName: 'Roofora B.V.',
  url: 'https://www.roofora.nl',
  tagline: 'Erkend dakdekkersbedrijf voor heel de Randstad',

  // SEED DATA — vervang door de echte (tracked) nummers zodra beschikbaar
  phone: '085 - 130 40 45',
  phoneHref: 'tel:+31851304045',
  whatsapp: 'https://wa.me/31851304045',
  whatsappDisplay: '06 - 13 04 04 45',
  email: 'info@dakdekker.nl',

  address: {
    street: 'Distelweg 88',
    postalCode: '1031 HH',
    city: 'Amsterdam',
    region: 'Noord-Holland',
    country: 'NL',
  },
  geo: { lat: 52.3908, lng: 4.9126 },

  kvk: '93482716', // SEED DATA — echte KvK-inschrijving invullen
  openingHours: 'Ma–Za 07:00–19:00 · spoed 24/7',
  openingHoursSchema: ['Mo-Sa 07:00-19:00'],

  // Trust metrics — koppel aan live Google Business Profile data (§6)
  rating: { value: 4.9, count: 240 },

  /** The speed-to-lead promise (blueprint §7) — shown after every form */
  callbackPromise: 'Wij bellen u binnen 15 minuten terug',

  trustPoints: [
    { label: '4,9 op Google', detail: '240+ beoordelingen', icon: 'star' },
    { label: 'Erkend & VCA-gecertificeerd', detail: 'Gediplomeerde dakdekkers', icon: 'shield' },
    { label: 'Geen aanbetaling', detail: 'U betaalt na oplevering', icon: 'euro' },
    { label: 'Gratis dakinspectie', detail: 'Met digitaal fotorapport', icon: 'check' },
  ],
} as const;

/** Route helpers — every internal link goes through these */
export const routes = {
  service: (slug: string) => `/${slug}`,
  kosten: (slug: string) => `/kosten/${slug}`,
  city: (slug: string) => `/dakdekker-${slug}`,
  project: (slug: string) => `/projecten/${slug}`,
} as const;
