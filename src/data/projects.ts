import type { Project } from './types';

// SEED DATA — vervang door echte projecten met foto's zodra de eerste
// klussen zijn opgeleverd (blueprint §1: elke klus wordt een pagina).
// Foto's lopen via <ProjectImage>, zodat echte beelden er later 1-op-1
// in geschoven kunnen worden zonder layout-verschuiving.
export const projects: Project[] = [
  {
    slug: 'amsterdam-ceintuurbaan-dakpannen',
    title: 'Dakpannen vervangen + isolatie — Ceintuurbaan, Amsterdam',
    citySlug: 'amsterdam',
    cityName: 'Amsterdam',
    street: 'Ceintuurbaan',
    year: 2026,
    serviceSlug: 'dakpannen-vervangen',
    materials: ['Keramische dakpannen (gesmoord)', 'Dakisolatie Rd 3,7', 'Nieuw loodwerk', 'Panlatten & folie'],
    surface: '85 m²',
    duration: '4 werkdagen',
    description: [
      'Het dak van dit karakteristieke pand aan de Ceintuurbaan was ruim zestig jaar oud: poreuze pannen, doorgezakte panlatten en geen enkele vorm van isolatie. In vier werkdagen hebben wij het complete dakvlak gestript en opnieuw opgebouwd.',
      'Op het bestaande beschot kwam isolatie aan de buitenzijde (Rd 3,7), gevolgd door nieuwe folie, tengels en panlatten en gesmoorde keramische pannen die passen bij het straatbeeld van De Pijp. Al het lood- en zinkwerk rond de dakkapel en schoorsteen is vernieuwd.',
      'De bewoners profiteren direct: een strak dak, een stillere zolder en een fors lagere energierekening — mede dankzij de ISDE-subsidie die wij mee hebben aangevraagd.',
    ],
    reviewQuote: {
      text: 'Vier dagen werk, elke avond netjes waterdicht achtergelaten en het resultaat is prachtig. De zolder is nu eindelijk een volwaardige kamer.',
      name: 'Familie Roos, Amsterdam',
    },
    imageVariant: 'pannen',
    images: {
      before: '/images/projects/amsterdam-ceintuurbaan-dakpannen/before.webp',
      after: '/images/projects/amsterdam-ceintuurbaan-dakpannen/after.webp',
    },
    featured: true,
  },
  {
    slug: 'haarlem-kleverpark-epdm',
    title: 'EPDM dakbedekking uitbouw — Kleverparkbuurt, Haarlem',
    citySlug: 'haarlem',
    cityName: 'Haarlem',
    street: 'Kleverparkweg',
    year: 2026,
    serviceSlug: 'epdm-dak',
    materials: ['EPDM-membraan 1,52 mm (één stuk)', 'Nieuwe hemelwaterafvoer', 'Aluminium daktrim'],
    surface: '28 m²',
    duration: '1 werkdag',
    description: [
      'De uitbouw van deze jaren-20 woning in het Kleverpark had een bitumen dak dat na twee overlagingen opnieuw lekte. Samen met de bewoners kozen we voor EPDM: één naadloos membraan dat 30 tot 50 jaar meegaat.',
      'In één werkdag is de oude bedekking verwijderd, het beschot plaatselijk hersteld en het EPDM-membraan koud verlijmd — zonder open vuur, belangrijk zo dicht op de houten aanbouw van de buren. De dakrand kreeg een strakke aluminium trim en de afvoer is vernieuwd.',
      'Het dak is meteen voorbereid op de zonnepanelen die de bewoners volgend jaar willen plaatsen: de constructie is doorgerekend voor een ballastsysteem.',
    ],
    reviewQuote: {
      text: 'In één dag klaar, naadloos afgewerkt tot in de hoeken en meteen voorbereid op zonnepanelen. Duidelijk verhaal, eerlijke prijs, vakwerk.',
      name: 'Kees Molenaar, Haarlem',
    },
    imageVariant: 'epdm',
    images: {
      before: '/images/projects/haarlem-kleverpark-epdm/before.webp',
      after: '/images/projects/haarlem-kleverpark-epdm/after.webp',
    },
  },
  {
    slug: 'utrecht-tuindorp-dakrenovatie',
    title: 'Complete dakrenovatie jaren-30 woning — Tuindorp, Utrecht',
    citySlug: 'utrecht',
    cityName: 'Utrecht',
    street: 'Van Everdingenlaan',
    year: 2026,
    serviceSlug: 'dakpannen-vervangen',
    materials: ['Keramische Tuile du Nord-pannen', 'Verholen goot in zink', 'Nieuw dakbeschot (deels)', 'Loodslabben'],
    surface: '92 m²',
    duration: '5 werkdagen',
    description: [
      'Deze jaren-30 woning in Tuindorp had de klassieke kwalen van zijn bouwjaar: poreuze Tuile du Nord-pannen, een doorgeroeste verholen goot en plaatselijk rot dakbeschot bij de aansluitingen.',
      'Wij hebben het dak volledig gestript, het beschot hersteld waar nodig en de verholen goot — het meest kwetsbare detail van dit woningtype — volledig in zink vernieuwd. Daarna is het dak opnieuw gedekt met keramische pannen in het originele model, zodat de woning zijn gezicht behoudt.',
      'Alle loodslabben rond de schoorsteen en dakkapel zijn vervangen. De woning is weer minstens vijftig jaar dicht, met behoud van het jaren-30 karakter waar deze buurt om geliefd is.',
    ],
    reviewQuote: {
      text: 'Je merkt dat deze mannen jaren-30 daken door en door kennen. Drie generaties achterstallig onderhoud in één week rechtgezet.',
      name: 'Jeroen Willemsen, Utrecht',
    },
    imageVariant: 'bitumen',
    images: {
      before: '/images/projects/utrecht-tuindorp-dakrenovatie/before.webp',
      after: '/images/projects/utrecht-tuindorp-dakrenovatie/after.webp',
    },
  },
  {
    slug: 'den-haag-statenkwartier-dakgoot',
    title: 'Zinken dakgoten + loodwerk vernieuwd — Statenkwartier, Den Haag',
    citySlug: 'den-haag',
    cityName: 'Den Haag',
    street: 'Frederik Hendriklaan',
    year: 2026,
    serviceSlug: 'dakgoot',
    materials: ['Zinken bakgoot (dikte 0,8 mm)', 'Nieuwe gootbeugels', 'Loodslabben schoorsteen', 'HWA-afvoeren'],
    surface: '34 m¹ goot',
    duration: '2 werkdagen',
    description: [
      'De originele zinken goten van dit herenhuis in het Statenkwartier waren na ruim veertig jaar op: doorgesleten naden, roestende beugels en lekkage op de erker. In twee dagen is al het goot- en loodwerk vernieuwd.',
      'De oude goten zijn vervangen door zinken bakgoten van 0,8 mm op nieuwe beugels, met soldeernaden zoals het hoort. Rond de schoorsteen en de erker zijn alle loodslabben vernieuwd, en de hemelwaterafvoeren zijn opnieuw uitgelijnd.',
      'Het metselwerk kan weer decennia droog blijven — en de gevel oogt direct strakker door de scherpe, doorlopende gootlijn.',
    ],
    reviewQuote: {
      text: 'Twee dagen, nul rommel en een gootlijn waar je langs kunt meten. De lekkage boven de erker is definitief verholpen.',
      name: 'Mevrouw Terpstra, Den Haag',
    },
    imageVariant: 'pannen',
    images: {
      before: '/images/projects/den-haag-statenkwartier-dakgoot/before.webp',
      after: '/images/projects/den-haag-statenkwartier-dakgoot/after.webp',
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function projectsByCity(citySlug: string): Project[] {
  return projects.filter((p) => p.citySlug === citySlug);
}

export const projectSlugs = projects.map((p) => p.slug);
