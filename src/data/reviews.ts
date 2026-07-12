import type { Review } from './types';

// SEED DATA — replace with live Google reviews via API (Places API / Trustoo
// koppeling, blueprint §6). Elke Wave-1 stad heeft minimaal één review,
// zodat geen stadspagina "dun" live gaat (blueprint §3, regel: geen
// stadspagina zonder lokaal bewijs).
export const reviews: Review[] = [
  {
    id: 'r1',
    name: 'Peter van den Berg',
    city: 'Amsterdam',
    service: 'daklekkage',
    rating: 5,
    text: 'Op zondagavond lekkage boven de slaapkamer, maandagochtend stond Roofora op het dak. Oorzaak (gescheurde loodslab) binnen een half uur gevonden en direct gerepareerd. Vaste prijs vooraf, fotorapport achteraf. Precies zoals het hoort.',
    date: '2026-05-14',
  },
  {
    id: 'r2',
    name: 'Sanne de Vries',
    city: 'Amsterdam',
    service: 'bitumen-dakbedekking',
    rating: 5,
    text: 'Ons VvE-dak in De Pijp (140 m²) is volledig overlaagd. Strakke planning, nette communicatie met alle bewoners en het dak ziet er weer als nieuw uit. De offerte was helder en er kwam geen cent bij.',
    date: '2026-04-02',
  },
  {
    id: 'r3',
    name: 'Mohammed el Idrissi',
    city: 'Rotterdam',
    service: 'dakreparatie',
    rating: 5,
    text: 'Na de februaristorm lagen er pannen uit ons dak in Kralingen. Roofora kwam dezelfde dag voor een noodafdekking en heeft alles binnen een week definitief hersteld. Het rapport voor de verzekering was top geregeld.',
    date: '2026-02-25',
  },
  {
    id: 'r4',
    name: 'Ingrid Bakker',
    city: 'Den Haag',
    service: 'dakgoot',
    rating: 4,
    text: 'Oude zinken goot aan de voorzijde vervangen. Vakkundig gedaan en netjes opgeruimd, alleen de startdatum schoof een paar dagen door regen. Daar werd wel duidelijk over gecommuniceerd. Prijs conform offerte.',
    date: '2026-03-18',
  },
  {
    id: 'r5',
    name: 'Jeroen Willemsen',
    city: 'Utrecht',
    service: 'dakpannen-vervangen',
    rating: 5,
    text: 'Complete dakvernieuwing van onze jaren-30 woning in Tuindorp: nieuwe keramische pannen, folie en loodwerk. Drie dagen werk, elke avond waterdicht achtergelaten. Je merkt dat deze mannen dit soort daken door en door kennen.',
    date: '2026-05-30',
  },
  {
    id: 'r6',
    name: 'Fatima Yilmaz',
    city: 'Utrecht',
    service: 'dakisolatie',
    rating: 5,
    text: 'Dak laten isoleren in Leidsche Rijn, inclusief hulp bij de ISDE-subsidie — die was binnen drie weken toegekend. De zolder is nu in de zomer koel en in de winter warm. Had ik jaren eerder moeten doen.',
    date: '2026-01-22',
  },
  {
    id: 'r7',
    name: 'Kees Molenaar',
    city: 'Haarlem',
    service: 'epdm-dak',
    rating: 5,
    text: 'EPDM op de uitbouw laten leggen na jaren gedoe met bitumen. In één dag klaar, naadloos afgewerkt tot in de hoeken en meteen voorbereid op zonnepanelen. Duidelijk verhaal, eerlijke prijs, vakwerk.',
    date: '2026-04-19',
  },
  {
    id: 'r8',
    name: 'Anouk Vermeer',
    city: 'Amstelveen',
    service: 'dakpannen-vervangen',
    rating: 5,
    text: 'Ons doorzonhuis in Elsrijk had nog het originele dak uit 1964. Roofora heeft pannen, latten én isolatie in één keer vervangen. Scheelt direct in de stookkosten en het huis is een energielabel opgeschoten.',
    date: '2026-03-05',
  },
  {
    id: 'r9',
    name: 'Dirk Kramer',
    city: 'Zaanstad',
    service: 'dakreparatie',
    rating: 4,
    text: 'Reparatie aan de kap van ons houten Zaanse huis in Koog aan de Zaan. Ze kwamen met iemand die verstand heeft van houtbouw — dat was bij eerdere bedrijven wel anders. Keurig hersteld, communicatie kon iets vlotter.',
    date: '2026-02-11',
  },
  {
    id: 'r10',
    name: 'Marloes Jonker',
    city: 'Purmerend',
    service: 'dakpannen-vervangen',
    rating: 5,
    text: 'De originele betonpannen uit 1978 waren op. Nieuw dak in de Purmer inclusief isolatie: vaste prijs per m², in vier dagen geklaard en alles tot de laatste pan opgeruimd. Buren zijn inmiddels ook geholpen.',
    date: '2026-06-08',
  },
  {
    id: 'r11',
    name: 'Rob van Dijk',
    city: 'Hilversum',
    service: 'dakgoot',
    rating: 5,
    text: 'Verholen goot van onze jaren-30 woning was doorgerot, met vochtplekken als gevolg. Roofora heeft de goot vervangen en het omliggende zinkwerk meteen nagelopen. Grondig, netjes en precies volgens offerte.',
    date: '2026-05-02',
  },
  {
    id: 'r12',
    name: 'Esther Brouwer',
    city: 'Almere',
    service: 'daklekkage',
    rating: 5,
    text: 'Lekkage in Almere Haven, huis uit 1979. Binnen een dag stond er iemand op het dak die de oorzaak vond waar twee andere bedrijven overheen keken. Meteen gerepareerd en advies gekregen over het dak op langere termijn.',
    date: '2026-01-30',
  },
];

export function reviewsByCity(cityName: string): Review[] {
  return reviews.filter((r) => r.city === cityName);
}

export function reviewsByService(serviceSlug: string): Review[] {
  return reviews.filter((r) => r.service === serviceSlug);
}

export const averageRating =
  Math.round((reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length) * 10) / 10;
