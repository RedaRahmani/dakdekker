import { site } from './site';
import type { City } from './types';

/**
 * Wave-1 steden (blueprint §3, maand 1–2). Elke stad krijgt uniek lokale
 * copy over de woningvoorraad — nooit templated tekst. Wave 2 en 3 volgen
 * in Phase 2/3. Telefoonnummers: centraal nummer tot de tracked nummers
 * per stad zijn aangevraagd (§8).
 */

const phone = site.phone;
const phoneHref = site.phoneHref;

function kostenFaq(stad: string): { q: string; a: string } {
  return {
    q: `Wat kost een dakdekker in ${stad}?`,
    a: `Onze dakdekkers werken in ${stad} met vaste prijzen: een lekkagereparatie kost gemiddeld €150 tot €450, dakpannen vervangen €65 tot €120 per m² en bitumen dakbedekking €55 tot €90 per m². Voorrijkosten rekenen wij niet. Na de gratis dakinspectie ontvangt u altijd eerst een vaste totaalprijs, voordat wij beginnen.`,
  };
}

function snelheidFaq(stad: string, detail: string): { q: string; a: string } {
  return {
    q: `Hoe snel kan een dakdekker in ${stad} zijn?`,
    a: detail,
  };
}

export const cities: City[] = [
  {
    slug: 'amsterdam',
    name: 'Amsterdam',
    region: 'Noord-Holland',
    intro:
      'Amsterdam is voor een dakdekker de meest veelzijdige stad van Nederland. In de binnenstad werken wij op grachtenpanden met steile kappen, eeuwenoude Oudhollandse pannen en veel lood- en zinkwerk — vaak onder monumententoezicht, dus met passend materiaal en oog voor detail. De 19e-eeuwse ring, van De Pijp tot Oud-West, kent juist kilometers plat dak: bitumen en EPDM op stadswoningen en portieketages, dikwijls in opdracht van VvE’s. In Zuid en de Rivierenbuurt onderhouden wij de karakteristieke jaren-30 pannendaken met hun brede overstekken, en in Noord en op IJburg staan wij op nieuwbouw waar de eerste dakbedekking inmiddels aan vernieuwing toe is. Ons team zit dagelijks in Amsterdam en kent de praktische kanten van werken in de stad: parkeervergunningen, smalle straten en steigers boven de gracht regelen wij zelf. Van Centrum tot Buitenveldert: binnen 24 uur staat er een dakdekker op uw dak.',
    phone,
    phoneHref,
    coordinates: { lat: 52.3676, lng: 4.9041 },
    faqs: [
      kostenFaq('Amsterdam'),
      snelheidFaq(
        'Amsterdam',
        'Ons team werkt elke dag in Amsterdam, dus bij daklekkage staan wij binnen 24 uur op uw dak — van Centrum tot Nieuw-West. Bij acute lekkage of stormschade komt de spoeddienst dezelfde dag, meestal binnen enkele uren. Bel ons en u hoort direct het verwachte aankomsttijdstip.'
      ),
    ],
    nearby: ['amstelveen', 'zaanstad', 'haarlem'],
  },
  {
    slug: 'rotterdam',
    name: 'Rotterdam',
    region: 'Zuid-Holland',
    intro:
      'Rotterdam is dé platte-dakenstad van Nederland. Door de wederopbouw na 1945 bestaat een groot deel van de woningvoorraad uit portiekflats, maisonnettes en stadswoningen met bitumen daken — veel daarvan zijn nu 30 tot 40 jaar oud en toe aan overlagen of volledige vernieuwing met EPDM. Wij werken door heel de stad, van Blijdorp tot Zuidwijk, en zijn gewend aan het samenspel met VvE’s en beheerders dat daarbij hoort. In vooroorlogse wijken als Kralingen, Hillegersberg en het Witte Dorp onderhouden wij juist pannendaken en de fijne detaillering van jaren-30 architectuur. En Rotterdam waait: de open ligging aan de Maas zorgt elke herfst voor verschoven pannen en losgewaaide dakbedekking. Onze stormdienst kent de stad, rijdt snel aan en werkt veilig op hoogte — ook op de hogere panden die Rotterdam rijk is. Binnen 24 uur staat er een dakdekker voor u klaar.',
    phone,
    phoneHref,
    coordinates: { lat: 51.9244, lng: 4.4777 },
    faqs: [
      kostenFaq('Rotterdam'),
      snelheidFaq(
        'Rotterdam',
        'In Rotterdam en de directe randgemeenten staan wij binnen 24 uur op uw dak. Bij stormschade — geen zeldzaamheid in deze open stad aan de Maas — schakelt onze spoeddienst dezelfde dag en maken wij het dak direct wind- en waterdicht. U hoort telefonisch meteen wanneer wij er zijn.'
      ),
    ],
    nearby: ['den-haag', 'utrecht'],
  },
  {
    slug: 'den-haag',
    name: 'Den Haag',
    region: 'Zuid-Holland',
    intro:
      'Den Haag stelt bijzondere eisen aan een dak. De zeewind en zoute lucht vanaf Scheveningen versnellen de slijtage van zink, lood en dakpannen merkbaar — wat elders veertig jaar meegaat, is hier soms na dertig jaar toe aan vervanging. Wij kennen die dynamiek en kiezen materialen daarop uit. De stad zelf is een lappendeken: statige vooroorlogse wijken als het Statenkwartier en Benoordenhout met hoge kappen en rijk detailleerd loodwerk, de typisch Haagse portiekwoningen met hun platte daken in Bezuidenhout en Laakkwartier, en de naoorlogse uitbreidingen in Mariahoeve en Morgenstond. In de Vogelwijk en Bohemen onderhouden wij veel jaren-30 pannendaken onder de kuststrook. Van rijksmonument tot portiekflat: onze dakdekkers werken dagelijks in Den Haag, kennen de welstandseisen van de beschermde stadsgezichten en staan binnen 24 uur op uw dak — ook in de badplaatsen.',
    phone,
    phoneHref,
    coordinates: { lat: 52.0705, lng: 4.3007 },
    faqs: [
      kostenFaq('Den Haag'),
      snelheidFaq(
        'Den Haag',
        'Onze dakdekkers werken dagelijks in Den Haag en omgeving en staan binnen 24 uur op uw dak, van Scheveningen tot Ypenburg. Juist hier zorgt de zeewind regelmatig voor acute schade: de spoeddienst is 24/7 bereikbaar en komt bij lekkage of stormschade dezelfde dag langs.'
      ),
    ],
    nearby: ['rotterdam', 'utrecht'],
  },
  {
    slug: 'utrecht',
    name: 'Utrecht',
    region: 'Utrecht',
    intro:
      'Utrecht combineert een middeleeuwse binnenstad met de grootste nieuwbouwwijk van Nederland — en alles daartussenin. Rond de Oudegracht werken wij op monumentale kappen met oude Hollandse pannen, waar zorgvuldigheid en passend materiaal verplicht zijn. In de geliefde jaren-30 schillen — Tuindorp, Oog in Al, Wittevrouwen — vervangen wij dakpannen en verholen goten van woningen die nu bijna een eeuw oud zijn: prachtig gebouwd, maar het originele dakbeschot en loodwerk zijn er vaak aan toe. Overvecht en Kanaleneiland kennen juist grote platte daken op flats en eengezinswoningen, terwijl in Leidsche Rijn en Vleuten de eerste generatie nieuwbouwdaken uit de jaren 2000 inmiddels onderhoud en isolatie-upgrades vraagt. Ons team zit wekelijks aan beide kanten van het Amsterdam-Rijnkanaal. Waar u ook woont in Utrecht: binnen 24 uur staat er een dakdekker van Roofora op uw dak.',
    phone,
    phoneHref,
    coordinates: { lat: 52.0907, lng: 5.1214 },
    faqs: [
      kostenFaq('Utrecht'),
      snelheidFaq(
        'Utrecht',
        'In Utrecht, Leidsche Rijn en de omliggende kernen staan wij binnen 24 uur op uw dak. Bij acute daklekkage komt de spoeddienst dezelfde dag — ook ’s avonds en in het weekend. Bel ons, app eventueel een foto van de schade, en u hoort direct hoe laat wij er zijn.'
      ),
    ],
    nearby: ['hilversum', 'almere'],
  },
  {
    slug: 'haarlem',
    name: 'Haarlem',
    region: 'Noord-Holland',
    intro:
      'Haarlem heeft een van de oudste binnensteden van Nederland, en dat merk je op het dak. Rond de Grote Markt werken wij op monumentale kappen met Oudhollandse pannen, gesmoorde vernieuwd-verbeterde pannen en veel historisch loodwerk — altijd in lijn met de eisen van het beschermd stadsgezicht. De geliefde vooroorlogse schil, van het Kleverpark tot de Amsterdamse Buurt, staat vol jaren-20 en jaren-30 woningen waarvan de daken nu massaal aan groot onderhoud toe zijn: doorgezakte gootklossen, poreuze pannen en verouderd zink zien wij er wekelijks. In Schalkwijk liggen juist grote platte daken uit de naoorlogse decennia die wij overlagen met bitumen of vernieuwen met EPDM. En de ligging achter de duinen betekent wind: na elke westerstorm is ons team in Haarlem te vinden. Binnen 24 uur op locatie, van Spaarndam tot Heemstede-grens.',
    phone,
    phoneHref,
    coordinates: { lat: 52.3874, lng: 4.6462 },
    faqs: [
      kostenFaq('Haarlem'),
      snelheidFaq(
        'Haarlem',
        'Haarlem ligt in ons kerngebied: binnen 24 uur staat er een dakdekker op uw dak, van het centrum tot Schalkwijk. Na westerstormen — hier achter de duinen geen uitzondering — rijdt onze spoeddienst dezelfde dag uit voor noodafdichting en herstel. Bel of app ons voor de verwachte aankomsttijd.'
      ),
    ],
    nearby: ['amsterdam', 'zaanstad'],
  },
  {
    slug: 'amstelveen',
    name: 'Amstelveen',
    region: 'Noord-Holland',
    intro:
      'Amstelveen is grotendeels gebouwd tussen 1950 en 1980, en dat bepaalt het dakwerk. De doorzonwoningen in Elsrijk, Randwijck en Groenelaan naderen met hun originele betonpannen de zestig jaar — wij vervangen er wekelijks daken, vrijwel altijd gecombineerd met buitenzijde-isolatie, want juist deze generatie woningen heeft nauwelijks dakisolatie. Keizer Karelpark en Bankras kennen veel platte daken op woningen en garages waar de bitumen laag op leeftijd is. In de villawijken rond het Oude Dorp en langs de Amsteldijk werken wij op grotere kappen met keramische pannen en uitgebreid zinkwerk. En Amstelveen is bomenrijk: verstopte en overlopende dakgoten zijn er elk najaar de nummer één klacht — reden dat veel inwoners hier een onderhoudscontract bij ons hebben. Vanuit ons Amsterdamse team zijn wij er binnen een kwartier: binnen 24 uur op het dak, spoed dezelfde dag.',
    phone,
    phoneHref,
    coordinates: { lat: 52.3114, lng: 4.8701 },
    faqs: [
      kostenFaq('Amstelveen'),
      snelheidFaq(
        'Amstelveen',
        'Amstelveen grenst aan onze thuisbasis Amsterdam: bij spoed zijn wij er vaak binnen een uur, en een reguliere inspectie of reparatie plannen wij binnen 24 uur in. Ook ’s avonds en in het weekend is de spoedlijn bereikbaar voor acute lekkage of stormschade.'
      ),
    ],
    nearby: ['amsterdam', 'haarlem'],
  },
  {
    slug: 'zaanstad',
    name: 'Zaanstad',
    region: 'Noord-Holland',
    intro:
      'Zaanstad is dakwerk met karakter. Langs de Zaan en in Zaandijk, Koog aan de Zaan en Westzaan staan de kenmerkende Zaanse houten huizen — groen geschilderd, met steile kappen, houten gevels en detailwerk dat vakmanschap vraagt: hier werk je niet met standaardoplossingen, maar met kennis van houtbouw, ventilatie en traditionele pannen. Tegelijk is Zaandam een echte arbeidersstad met straten vol vooroorlogse rijwoningen en naoorlogse wijken als Poelenburg en Peldersveld, waar wij pannendaken vervangen en platte daken van bergingen en uitbouwen vernieuwen. Rond Inverdan en het centrum van Zaandam komt daar moderne nieuwbouw bij, vaak met grote platte dakvlakken. Het vochtige klimaat aan de Zaan maakt mosgroei en houtrot hier tot terugkerende thema’s — precies waar onze gratis dakinspectie op controleert. Van Assendelft tot Krommenie: binnen 24 uur staat Roofora op uw dak.',
    phone,
    phoneHref,
    coordinates: { lat: 52.453, lng: 4.813 },
    faqs: [
      kostenFaq('Zaanstad'),
      snelheidFaq(
        'Zaanstad',
        'Zaanstad ligt op tien minuten van ons Amsterdamse team: een inspectie of reparatie staat binnen 24 uur gepland, van Zaandam tot Krommenie. Bij acute lekkage — bijvoorbeeld in een houten Zaans huis, waar snel handelen extra belangrijk is — komt de spoeddienst dezelfde dag.'
      ),
    ],
    nearby: ['amsterdam', 'purmerend'],
  },
  {
    slug: 'purmerend',
    name: 'Purmerend',
    region: 'Noord-Holland',
    intro:
      'Purmerend groeide als groeikern in de jaren zeventig en tachtig explosief, en die bouwgolf bepaalt vandaag het dakonderhoud. In wijken als Overwhere, Wheermolen en de Purmer liggen duizenden eengezinswoningen waarvan de originele betonpannen nu veertig tot vijftig jaar oud zijn: poreus geworden, vol mos en regelmatig de oorzaak van lekkages. Wij vervangen er complete daken, meestal inclusief nieuwe panlatten, folie en isolatie — de energierekening van deze generatie woningen kan fors omlaag. Weidevenne is jonger, maar ook daar zijn de eerste daken van rond 2000 toe aan controle en onderhoud, net als de vele platte daken op uitbouwen en bergingen. De historische binnenstad rond de Koemarkt vraagt juist om traditioneel vakwerk met keramische pannen en zink. Purmerend ligt binnen ons kerngebied: binnen 24 uur op locatie, en bij spoed dezelfde dag op het dak.',
    phone,
    phoneHref,
    coordinates: { lat: 52.5053, lng: 4.9592 },
    faqs: [
      kostenFaq('Purmerend'),
      snelheidFaq(
        'Purmerend',
        'Purmerend en de omliggende dorpen in Waterland bedienen wij vanuit Amsterdam-Noord: binnen 24 uur staat er een dakdekker op uw dak. Bij acute daklekkage of stormschade rijdt de spoeddienst dezelfde dag uit — bel de spoedlijn en u hoort direct de verwachte aankomsttijd.'
      ),
    ],
    nearby: ['zaanstad', 'amsterdam'],
  },
  {
    slug: 'hilversum',
    name: 'Hilversum',
    region: 'Noord-Holland',
    intro:
      'Hilversum is architectuurstad — van de wereldberoemde Dudok-scholen tot de villaparken op de heuvels — en dat zie je terug op de daken. In Trompenberg, Boomberg en het Nimrodpark werken wij op grote villakappen met keramische pannen, brede overstekken, dakkapellen en veel zink- en koperwerk: daken waar detaillering het verschil maakt. De karakteristieke tuinwijken uit de jaren twintig en dertig, zoals het Bloemenkwartier en Over ’t Spoor, vragen nu om groot onderhoud: originele pannen zijn poreus, verholen goten roesten door en het dakbeschot is aan een isolatieslag toe. Het bosrijke Gooi heeft ook een keerzijde: overhangende bomen betekenen mos op de pannen en elk najaar volle dakgoten — gootonderhoud is hier onze meest gevraagde service. Wij werken wekelijks in Hilversum en het hele Gooi, binnen 24 uur op locatie, met respect voor het vele beschermde erfgoed.',
    phone,
    phoneHref,
    coordinates: { lat: 52.2292, lng: 5.1669 },
    faqs: [
      kostenFaq('Hilversum'),
      snelheidFaq(
        'Hilversum',
        'In Hilversum en de Gooise dorpen — Bussum, Laren, Blaricum — staat er binnen 24 uur een dakdekker van Roofora op uw dak. De spoeddienst is dag en nacht bereikbaar en komt bij acute lekkage dezelfde dag. App gerust een foto van de schade voor een snelle eerste inschatting.'
      ),
    ],
    nearby: ['utrecht', 'almere'],
  },
  {
    slug: 'almere',
    name: 'Almere',
    region: 'Flevoland',
    intro:
      'Almere is de jongste grote stad van Nederland, maar dakenwerk is er volop. Almere Haven werd vanaf 1976 gebouwd en die eerste generatie daken is nu bijna vijftig jaar oud: originele betonpannen, verweerde shingles en platte daken die hun derde bitumenlaag naderen. Wij vervangen er wekelijks complete daken, vrijwel altijd met een isolatie-upgrade — de bouwnormen van toen halen de comforteisen van nu niet. Almere Stad en Buiten volgden in de jaren tachtig en negentig met een enorme variatie: lessenaarsdaken, platte daken en experimentele woningtypen die om maatwerk vragen. In Poort, Hout en op de vele zelfbouwkavels werken wij juist op moderne daken, vaak met EPDM en voorbereid op zonnepanelen. De open polderligging maakt Almere bovendien gevoelig voor stormschade. Onze dakdekkers kennen elk stadsdeel: binnen 24 uur op uw dak, spoed dezelfde dag.',
    phone,
    phoneHref,
    coordinates: { lat: 52.3508, lng: 5.2647 },
    faqs: [
      kostenFaq('Almere'),
      snelheidFaq(
        'Almere',
        'Almere bereiken wij snel via de A1 en A6: binnen 24 uur staat er een dakdekker op uw dak, van Haven tot Poort. Na stormen — de open polder vangt veel wind — rijdt onze spoeddienst dezelfde dag uit voor noodafdichting. Bel de spoedlijn voor de actuele aanrijtijd.'
      ),
    ],
    nearby: ['amsterdam', 'hilversum', 'utrecht'],
  },
];

export function getCity(slug: string): City | undefined {
  return cities.find((c) => c.slug === slug);
}

export const citySlugs = cities.map((c) => c.slug);
