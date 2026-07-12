import type { KostenPage } from './types';

/**
 * De /kosten/-hub: het categorie-killer-onderdeel (blueprint §4).
 * dakpannen-vervangen en dak-vervangen zijn volledig uitgeschreven (P1);
 * de overige vier zijn compacter maar compleet — uitbreiden in Phase 2.
 */
export const kostenPages: KostenPage[] = [
  {
    slug: 'dakpannen-vervangen',
    metaTitle: 'Dakpannen vervangen kosten 2026: prijs per m² | Roofora',
    metaDescription:
      'Wat kost dakpannen vervangen in 2026? Bekijk actuele prijzen per m² voor beton en keramiek, rekenvoorbeelden per woningtype en bereken direct uw eigen prijs.',
    h1: 'Dakpannen vervangen: kosten per m² in 2026',
    intro:
      'U overweegt uw dakpannen te laten vervangen en wilt weten waar u financieel aan toe bent. Op deze pagina vindt u de actuele prijzen per vierkante meter, rekenvoorbeelden per woningtype en de factoren die de prijs bepalen — gebaseerd op de daken die wij dit jaar zelf hebben uitgevoerd.',
    directAnswer:
      'Dakpannen vervangen kost in 2026 gemiddeld €65 tot €120 per m², inclusief sloop, afvoer, nieuwe panlatten, dakfolie en arbeid. Voor een rijwoning van 60 m² betaalt u €3.900 tot €7.200, voor een vrijstaande woning van 120 m² circa €8.500 tot €14.500. Betonpannen zijn het voordeligst, keramische pannen gaan het langst mee.',
    materialIds: ['dakpannen-beton', 'dakpannen-keramisch', 'shingles'],
    priceTableCaption: 'Indicatieve prijzen per m², inclusief arbeid, panlatten, folie en afvoer (prijspeil 2026, incl. btw).',
    factors: [
      {
        title: 'Keuze van de dakpan',
        text: 'Betonpannen kosten €65–90 per m² all-in en gaan 40 tot 50 jaar mee. Keramische pannen kosten €85–120 per m², maar halen 60 tot 80 jaar en behouden hun kleur. Bijzondere modellen of geglazuurde pannen zitten daarboven.',
      },
      {
        title: 'Staat van panlatten en dakbeschot',
        text: 'Panlatten en folie vervangen wij standaard mee. Blijkt het dakbeschot plaatselijk rot — bij oudere woningen geen uitzondering — dan komt herstel daarvan bovenop de meterprijs. Wij melden dit altijd vóór aanvang, nooit achteraf.',
      },
      {
        title: 'Bereikbaarheid en steigerwerk',
        text: 'Een vrijstaande woning met ruimte rondom is voordeliger te steigeren dan een smalle stadswoning met dakkapellen aan een gracht. Steigerkosten bedragen doorgaans €800 tot €2.000 en zijn in onze offertes altijd gespecificeerd.',
      },
      {
        title: 'Details: schoorstenen, dakkapellen en goten',
        text: 'Elke doorbreking van het dakvlak — schoorsteen, dakkapel, dakraam — vraagt loodwerk en maatwerk. Reken per detail op €150 tot €600 extra, afhankelijk van de staat van het bestaande lood- en zinkwerk.',
      },
      {
        title: 'Combineren met isolatie',
        text: 'Het dak ligt toch open: buitenzijde-isolatie kost dan slechts €40 tot €60 per m² extra, terwijl u ISDE-subsidie ontvangt en direct op uw energierekening bespaart. Ruim de helft van onze klanten kiest hiervoor.',
      },
    ],
    examples: [
      {
        label: 'Rijwoning, Purmerend (1978)',
        scope: '58 m² betonpannen, nieuwe panlatten en folie, zonder isolatie',
        price: '€ 4.850',
      },
      {
        label: 'Jaren-30 tussenwoning, Utrecht',
        scope: '72 m² keramische pannen, nieuw loodwerk rond dakkapel en schoorsteen',
        price: '€ 8.900',
      },
      {
        label: 'Doorzonwoning, Amstelveen (1964)',
        scope: '85 m² betonpannen + buitenzijde-isolatie Rd 3,7 (vóór aftrek ISDE-subsidie)',
        price: '€ 12.400',
      },
    ],
    sections: [
      {
        h2: 'Wanneer is vervangen voordeliger dan repareren?',
        body: [
          'Losse kapotte pannen vervangen kost €150 tot €300 en is bij een verder gezond dak altijd de eerste keus. Het omslagpunt ligt bij structurele gebreken: pannen die over het hele dakvlak poreus zijn, panlatten die doorzakken of folie die vergaan is. Vanaf dat moment betaalt u bij elke storm opnieuw voor reparaties, terwijl de onderliggende oorzaak blijft.',
          'Onze vuistregel uit de praktijk: geeft u binnen vijf jaar meer dan €1.500 uit aan losse reparaties, dan was volledig vervangen — omgerekend per jaar levensduur — vrijwel zeker goedkoper geweest. Tijdens de gratis dakinspectie rekenen wij beide scenario’s transparant voor u door.',
        ],
      },
      {
        h2: 'Hoe is de prijs per m² opgebouwd?',
        body: [
          'Van elke euro die u aan een nieuw pannendak uitgeeft, gaat grofweg 40% naar materiaal (pannen, panlatten, tengels, folie, bevestigers), 45% naar vakmanschap (slopen, opbouwen, loodwerk, afwerking) en 15% naar logistiek: steiger, container en afvoer van de oude pannen. Oude dakpannen voeren wij gescheiden af; herbruikbare exemplaren gaan naar de hergebruikmarkt, wat de afvoerkosten drukt.',
          'Let bij het vergelijken van offertes op wat er wél en niet in de meterprijs zit. Een lage prijs per m² exclusief folie, loodwerk en afvoer is uiteindelijk vaak duurder. Bij Roofora is de offerte all-in en de prijs vast: wat wij offreren, is wat u betaalt.',
        ],
      },
      {
        h2: 'Kunt u besparen op het vervangen van dakpannen?',
        body: [
          'Ja, op drie manieren. Ten eerste: plan het werk in het laagseizoen (november–februari); onze planning is dan ruimer en dat merkt u in de prijs. Ten tweede: combineer klussen. Moet ook de dakgoot of het voegwerk van de schoorsteen aangepakt worden, dan staat de steiger er toch al — dubbele steigerkosten voorkomt u zo. Ten derde: kies betonpannen als het budget knelt; het prijsverschil met keramiek is circa 30%.',
          'Waar u niet op moet besparen: folie, panlatten en loodwerk. Dat zijn de onderdelen die het dak daadwerkelijk waterdicht houden — de pan is vooral de slijtlaag erboven.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Wat kost dakpannen vervangen voor een rijtjeshuis?',
        a: 'Een gemiddeld rijtjeshuis heeft 50 tot 70 m² dakvlak. Met betonpannen betaalt u dan €3.900 tot €6.300, met keramische pannen €4.900 tot €8.400 — inclusief panlatten, folie, arbeid en afvoer. De exacte prijs hangt af van details als dakkapellen en de staat van het dakbeschot.',
      },
      {
        q: 'Zit er btw-voordeel op dakpannen vervangen?',
        a: 'Voor woningen ouder dan twee jaar geldt het verlaagde btw-tarief van 9% op arbeid; op materiaal betaalt u 21%. Omdat arbeid bijna de helft van de totaalprijs uitmaakt, scheelt dat honderden euro’s. Onze offertes specificeren beide tarieven, zodat u precies ziet wat u betaalt.',
      },
      {
        q: 'Kan ik subsidie krijgen bij het vervangen van dakpannen?',
        a: 'Op de dakpannen zelf niet, maar combineert u het vervangen met dakisolatie (Rd ≥ 3,5), dan ontvangt u ISDE-subsidie van circa €19 per m² — bij een tweede isolatiemaatregel zelfs het dubbele. Omdat het dak toch open ligt, is dit financieel het beste moment om te isoleren.',
      },
      {
        q: 'Hoe nauwkeurig is een prijs per m² vooraf?',
        a: 'Een meterprijs geeft een goede eerste indicatie, maar de definitieve prijs vraagt een inspectie: de staat van beschot, loodwerk en details bepaalt de laatste 10 tot 20%. Daarom is onze dakinspectie gratis. Daarna ontvangt u een vaste totaalprijs die niet meer verandert — ook niet bij tegenvallers.',
      },
    ],
    serviceSlug: 'dakpannen-vervangen',
  },
  {
    slug: 'dak-vervangen',
    metaTitle: 'Dak vervangen kosten 2026: compleet overzicht | Roofora',
    metaDescription:
      'Wat kost een compleet nieuw dak in 2026? Prijzen per m² voor hellende en platte daken, rekenvoorbeelden en bespaartips. Bereken uw prijs in 2 minuten.',
    h1: 'Dak vervangen: de complete kosten in 2026',
    intro:
      'Een compleet nieuw dak is een van de grootste onderhoudsinvesteringen in een woning — en tegelijk een investering die zich uitbetaalt in waarde, energieverbruik en decennia zorgeloosheid. Hieronder vindt u wat een dak vervangen in 2026 werkelijk kost, per daktype en per woningtype.',
    directAnswer:
      'Een compleet hellend dak vervangen kost in 2026 gemiddeld €120 tot €220 per m², inclusief pannen, panlatten, folie en loodwerk. Een plat dak vervangen kost €90 tot €160 per m². Voor een gemiddelde tussenwoning komt dat neer op €7.500 tot €14.000; een vrijstaande woning kost €15.000 tot €30.000.',
    materialIds: ['dak-vervangen-hellend', 'dak-vervangen-plat', 'isolatie-buiten'],
    priceTableCaption: 'Indicatieve prijzen per m² voor volledige dakvervanging (prijspeil 2026, incl. btw).',
    factors: [
      {
        title: 'Daktype en constructie',
        text: 'Een hellend pannendak kost meer per m² dan een plat dak: meer materiaalvarianten, meer detailwerk en steiger. Moet ook de constructie (sporen, gordingen, beschot) hersteld worden, reken dan op €50 tot €150 per m² extra voor de betreffende vlakken.',
      },
      {
        title: 'Materiaalkeuze',
        text: 'Betonpannen zijn het voordeligst, keramiek de duurzaamste keuze voor hellende daken. Bij platte daken is bitumen de instap en EPDM de langetermijnkeuze. Het materiaal bepaalt 30 tot 40% van de totaalprijs.',
      },
      {
        title: 'Isolatie meenemen',
        text: 'Bij volledige vervanging is buitenzijde-isolatie de logische stap: €40 tot €60 per m² meerprijs, deels terugverdiend via ISDE-subsidie en direct via de energierekening. Nieuw dak zonder isolatie is in 2026 zelden verstandig.',
      },
      {
        title: 'Bereikbaarheid, steiger en afvoer',
        text: 'Steigerwerk (€800–2.500), containers en afvoer van het oude dak vormen samen 10 tot 15% van de totaalprijs. Hoekwoningen en vrijstaande woningen zijn per m² vaak iets voordeliger dan smalle tussenwoningen met lastige bereikbaarheid.',
      },
      {
        title: 'Details en bijwerk',
        text: 'Dakkapellen, schoorstenen, dakramen en goten bepalen de laatste schil van de prijs. Een dakraam meeplaatsen is tijdens dakvervanging honderden euro’s voordeliger dan achteraf — hetzelfde geldt voor nieuwe dakgoten.',
      },
    ],
    examples: [
      {
        label: 'Tussenwoning, Almere Haven (1979)',
        scope: '62 m² hellend dak: nieuwe betonpannen, folie, latten en buitenzijde-isolatie',
        price: '€ 11.200',
      },
      {
        label: 'Bovenwoning VvE, Rotterdam',
        scope: '95 m² plat dak: sloop, nieuw tweelaags bitumen, randafwerking en afvoeren',
        price: '€ 10.800',
      },
      {
        label: 'Vrijstaande woning, Hilversum',
        scope: '140 m² hellend dak: keramische pannen, nieuw zinkwerk, verholen goten, isolatie',
        price: '€ 27.500',
      },
    ],
    sections: [
      {
        h2: 'Wanneer moet een dak volledig vervangen worden?',
        body: [
          'Een dak is aan volledige vervanging toe wanneer de problemen structureel worden: lekkages die op meerdere plekken terugkeren, pannen die over het hele vlak poreus zijn, dakbeschot dat veert of doorbuigt, of een plat dak met blazen en ingesloten vocht in meerdere lagen. Leeftijd is de beste voorspeller — pannendaken gaan 50 tot 80 jaar mee, bitumen 25 tot 30 jaar.',
          'Twijfelt u? Laat het objectief vaststellen. Onze gratis dakinspectie eindigt in een digitaal rapport met foto’s en een eerlijk advies: repareren als het kan, vervangen als het moet. Beide met prijs, zodat u zelf kunt afwegen.',
        ],
      },
      {
        h2: 'Wat levert een nieuw dak op?',
        body: [
          'Naast decennia rust levert een nieuw dak aantoonbare waarde op. Gecombineerd met isolatie stijgt het energielabel van de woning vaak één tot twee stappen — bij de huidige energieprijzen bespaart een geïsoleerd dak een gemiddelde tussenwoning €400 tot €700 per jaar. Makelaars rekenen een recent vernieuwd dak bovendien mee in de vraagprijs: kopers weten dat hen twintig-plus jaar geen groot onderhoud wacht.',
          'Vergeet de verzekerbaarheid niet: bij een dak in slechte staat kunnen verzekeraars stormschade-claims afwijzen wegens achterstallig onderhoud. Een gedocumenteerd nieuw dak voorkomt die discussie definitief.',
        ],
      },
      {
        h2: 'Zo houdt u de kosten in de hand',
        body: [
          'Vraag altijd een gespecificeerde, vaste totaalprijs — geen richtprijs met stelposten. Plan het werk buiten het stormseizoen zodat de planning ruim is. Combineer alles wat een steiger nodig heeft in één klus: dak, goten, schoorsteenvoegwerk en eventueel schilderwerk van de boeidelen. En neem isolatie direct mee; achteraf isoleren kost het dubbele.',
          'Financiering hoeft geen drempel te zijn: voor dakisolatie en verduurzaming bestaat het Warmtefonds met lage rente, en de ISDE-subsidie dekt een deel van de isolatiekosten. Wij rekenen de subsidie standaard in onze offertes mee, zodat u netto weet waar u aan toe bent.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Wat kost een compleet nieuw dak voor een tussenwoning?',
        a: 'Een gemiddelde tussenwoning heeft 55 tot 75 m² hellend dakvlak. Volledige vervanging kost dan €7.500 tot €14.000, inclusief pannen, folie, panlatten, loodwerk, steiger en afvoer. Neemt u buitenzijde-isolatie mee, reken dan op €2.500 tot €4.500 extra, vóór aftrek van ISDE-subsidie.',
      },
      {
        q: 'Hoe lang duurt het vervangen van een compleet dak?',
        a: 'Een tussenwoning doen wij in drie tot vijf werkdagen, een vrijstaande woning in één tot twee weken — inclusief sloop, opbouw en afwerking. Uw woning blijft bewoonbaar: wij werken per dakvlak en laten het dak elke avond wind- en waterdicht achter, ook tijdens de klus.',
      },
      {
        q: 'Is een nieuw dak btw-voordelig?',
        a: 'Ja. Voor woningen ouder dan twee jaar geldt 9% btw op arbeid in plaats van 21%. Bij een volledige dakvervanging, waar arbeid zo’n 45% van de prijs uitmaakt, scheelt dat al snel €700 tot €1.500. In onze offertes staan beide btw-tarieven gespecificeerd.',
      },
      {
        q: 'Kan mijn dak in de winter vervangen worden?',
        a: 'Vrijwel altijd. Pannendaken vervangen wij het hele jaar door; alleen bij vorst, sneeuw of harde wind pauzeren we om veiligheids- en kwaliteitsredenen. Bitumen en EPDM verwerken wij bij temperaturen boven circa 5 °C. Het laagseizoen heeft zelfs voordelen: kortere wachttijden en vaak een scherpere prijs.',
      },
    ],
    serviceSlug: 'dakpannen-vervangen',
  },

  // ── Compacte kosten-pagina's (volledig uitschrijven in Phase 2) ──
  {
    slug: 'plat-dak',
    metaTitle: 'Plat dak kosten 2026: bitumen & EPDM per m² | Roofora',
    metaDescription:
      'Wat kost een plat dak vernieuwen? Actuele prijzen per m² voor bitumen en EPDM, inclusief rekenvoorbeelden. Bereken direct de prijs voor uw platte dak.',
    h1: 'Plat dak vernieuwen: kosten per m² in 2026',
    intro:
      'Of het nu om een uitbouw, garage of compleet woningdak gaat: de prijs van een plat dak wordt bepaald door het materiaal, de staat van de ondergrond en de randdetails. Hieronder de actuele prijzen en de afwegingen.',
    directAnswer:
      'Een plat dak vernieuwen kost in 2026 gemiddeld €55 tot €110 per m²: tweelaags bitumen €55–90, EPDM-rubber €70–110. Overlagen van een gezonde bestaande laag kan al vanaf €40 per m². Voor een uitbouw van 25 m² betaalt u dus circa €1.400 tot €2.750, inclusief arbeid en randafwerking.',
    materialIds: ['bitumen', 'epdm', 'dak-vervangen-plat', 'isolatie-plat'],
    priceTableCaption: 'Indicatieve prijzen per m² voor platte daken (prijspeil 2026, incl. btw en arbeid).',
    factors: [
      {
        title: 'Bitumen of EPDM',
        text: 'Bitumen is voordeliger in aanschaf en plaatselijk goed te repareren; EPDM kost 20 tot 30% meer maar gaat 1,5 tot 2 keer langer mee. Over de volledige levensduur gerekend is EPDM meestal de goedkoopste keuze.',
      },
      {
        title: 'Overlagen of volledig vernieuwen',
        text: 'Is de bestaande laag droog en hechtend, dan bespaart overlagen de sloop- en stortkosten (€10–20 per m²). Bij blazen, vocht of een derde laag moet het dak eerst kaal — dat beoordelen wij tijdens de gratis inspectie.',
      },
      {
        title: 'Randen, afvoeren en doorvoeren',
        text: 'Daktrimmen, hemelwaterafvoeren en doorvoeren voor ventilatie of rookgas bepalen het detailwerk. Reken per afvoer of doorvoer op €75 tot €200; nieuwe daktrim kost €15 tot €30 per meter.',
      },
      {
        title: 'Isolatie meenemen',
        text: 'Een plat dak isoleert u veilig alleen aan de buitenzijde (warm dak), en dus tijdens het vernieuwen van de bedekking: €50 tot €85 per m² meerprijs, met ISDE-subsidie van circa €19 per m² terug.',
      },
    ],
    examples: [
      { label: 'Uitbouw, Haarlem', scope: '28 m² EPDM incl. nieuwe afvoer en daktrim', price: '€ 2.650' },
      { label: 'Garage, Amstelveen', scope: '21 m² tweelaags bitumen, overlaging', price: '€ 1.150' },
      { label: 'Woningdak VvE, Rotterdam', scope: '95 m² bitumen, volledig vernieuwd incl. isolatie', price: '€ 16.200' },
    ],
    sections: [],
    faqs: [
      {
        q: 'Wat kost een plat dak van 30 m² vernieuwen?',
        a: 'Voor 30 m² betaalt u met tweelaags bitumen €1.650 tot €2.700 en met EPDM €2.100 tot €3.300, inclusief arbeid en randafwerking. Kan de bestaande laag overlaagd worden, dan zakt de prijs naar circa €1.200 tot €1.800. Isolatie meenemen kost €1.500 tot €2.550 extra, vóór subsidie.',
      },
      {
        q: 'Hoe vaak moet een plat dak vernieuwd worden?',
        a: 'Tweelaags bitumen gaat 25 tot 30 jaar mee, EPDM 30 tot 50 jaar. Laat een plat dak vanaf twintig jaar leeftijd elke twee à drie jaar controleren op blazen, naden en stilstaand water. Tijdig overlagen is aanzienlijk goedkoper dan wachten tot lekkage de isolatie en het beschot aantast.',
      },
    ],
    serviceSlug: 'bitumen-dakbedekking',
  },
  {
    slug: 'dakisolatie',
    metaTitle: 'Dakisolatie kosten 2026: prijs, subsidie & besparing | Roofora',
    metaDescription:
      'Wat kost dakisolatie in 2026? Prijzen per m² voor binnen- en buitenzijde, ISDE-subsidiebedragen en terugverdientijd. Bereken direct uw prijs en besparing.',
    h1: 'Dakisolatie: kosten, subsidie en besparing in 2026',
    intro:
      'Dakisolatie is de energiebesparende maatregel met de kortste terugverdientijd na spouwmuurisolatie. De prijs hangt af van de methode: van binnenuit isoleren is voordelig en snel, buitenzijde-isolatie is grondiger en combineert u met dakrenovatie.',
    directAnswer:
      'Dakisolatie kost in 2026 gemiddeld €45 tot €80 per m² aan de binnenzijde en €90 tot €130 per m² aan de buitenzijde, inclusief nieuwe dakbedekking. Via de ISDE ontvangt u circa €19 per m² subsidie terug. Een gemiddelde zolder van 50 m² isoleren kost daarmee netto €1.300 tot €3.000.',
    materialIds: ['isolatie-binnen', 'isolatie-buiten', 'isolatie-plat'],
    priceTableCaption: 'Indicatieve prijzen per m² voor dakisolatie, vóór aftrek ISDE-subsidie (prijspeil 2026).',
    factors: [
      {
        title: 'Binnenzijde of buitenzijde',
        text: 'Binnenzijde-isolatie is per m² het voordeligst en in één à twee dagen klaar. Buitenzijde-isolatie is duurder maar bouwfysisch superieur en de logische keuze zodra de dakbedekking toch vervangen wordt.',
      },
      {
        title: 'Gewenste isolatiewaarde (Rd)',
        text: 'Voor ISDE-subsidie is Rd ≥ 3,5 vereist; wij isoleren standaard op die norm of hoger. Een hogere Rd-waarde kost enkele euro’s per m² extra maar verhoogt de besparing en het wooncomfort blijvend.',
      },
      {
        title: 'Afwerking van de binnenzijde',
        text: 'Kiest u bij binnenzijde-isolatie voor afwerking met gipsplaat en plinten, dan komt daar €25 tot €40 per m² bij. Zonder afwerking (bijvoorbeeld op een bergzolder) blijft de prijs aan de onderkant van de bandbreedte.',
      },
      {
        title: 'Ventilatie en dampremming',
        text: 'Goede dampremming en doorventilatie zijn cruciaal om condens in de constructie te voorkomen. Dit zit standaard in onze prijs — bespaar hier nooit op, want condensschade kost een veelvoud van de isolatie.',
      },
    ],
    examples: [
      { label: 'Tussenwoning, Utrecht', scope: '48 m² binnenzijde-isolatie Rd 3,8 incl. dampscherm', price: '€ 2.950' },
      { label: 'Doorzonwoning, Amstelveen', scope: '85 m² buitenzijde-isolatie bij dakvernieuwing (meerprijs)', price: '€ 4.100' },
      { label: 'Uitbouw plat dak, Amsterdam', scope: '24 m² warm-dak isolatie bij nieuwe bitumenlaag', price: '€ 1.550' },
    ],
    sections: [],
    faqs: [
      {
        q: 'Hoeveel ISDE-subsidie krijg ik op dakisolatie?',
        a: 'De ISDE vergoedt in 2026 circa €19 per m² dakisolatie bij minimaal 20 m² en Rd ≥ 3,5. Combineert u het binnen twaalf maanden met een tweede maatregel — bijvoorbeeld vloerisolatie of HR++-glas — dan verdubbelt het bedrag ongeveer. Wij leveren alle bewijsstukken en dienen de aanvraag desgewenst voor u in.',
      },
      {
        q: 'Wat is de terugverdientijd van dakisolatie?',
        a: 'Een ongeïsoleerd dak laat tot 30% van de warmte weg. Na isolatie bespaart een gemiddelde tussenwoning €400 tot €700 per jaar aan gas. Bij een netto-investering van €2.000 tot €3.500 verdient dakisolatie zich daarmee in vier tot acht jaar terug — sneller wanneer de energieprijzen stijgen.',
      },
    ],
    serviceSlug: 'dakisolatie',
  },
  {
    slug: 'dakkapel',
    metaTitle: 'Dakkapel renoveren kosten 2026: prijzen | Roofora',
    metaDescription:
      'Wat kost een dakkapel renoveren? Prijzen voor nieuw boeiwerk, zijwangen, dakbedekking en zinkwerk — van opknapbeurt tot complete renovatie. Vraag uw prijs op.',
    h1: 'Dakkapel renoveren: kosten in 2026',
    intro:
      'Een dakkapel is het meest weersbelaste deel van het dak: plat dak, zijwangen, boeidelen en zinkwerk krijgen alles te verduren. Renovatie is vrijwel altijd voordeliger dan vervangen — mits op tijd uitgevoerd.',
    directAnswer:
      'Een dakkapel renoveren kost in 2026 gemiddeld €1.500 tot €5.500. Een opknapbeurt — nieuw dakleer en schilderwerk — zit rond €1.500 tot €2.500. Complete renovatie met nieuw boeiwerk, zijwangen in kunststof en nieuw zinkwerk kost €3.500 tot €5.500. Volledige vervanging van de dakkapel begint rond €7.500.',
    materialIds: ['dakkapel-renovatie', 'epdm', 'dakgoot-zink'],
    priceTableCaption: 'Indicatieve prijzen voor dakkapelrenovatie en bijbehorend werk (prijspeil 2026).',
    factors: [
      {
        title: 'Omvang van de renovatie',
        text: 'Alleen het platte dakje vernieuwen met EPDM kost €750 tot €1.250. Komen boeidelen, zijwangen en zinkwerk erbij, dan groeit de klus naar een volledige renovatie. Rot in het houtskelet bepaalt de bovenkant van de prijs.',
      },
      {
        title: 'Materiaalkeuze afwerking',
        text: 'Zijwangen en boeidelen in onderhoudsarm kunststof of Keralit kosten meer dan hout, maar schelen elke vijf jaar een schilderbeurt op hoogte — over de levensduur vrijwel altijd de voordeligste keuze.',
      },
      {
        title: 'Bereikbaarheid',
        text: 'Een dakkapel aan de achterzijde op een steil dak vraagt steiger of hoogwerker (€350–900). Aan de voorzijde met stoep of oprit volstaat vaak een ladderlift, wat de prijs drukt.',
      },
    ],
    examples: [
      { label: 'Dakkapel jaren-70, Purmerend', scope: 'Nieuw EPDM-dakje, boeidelen in kunststof', price: '€ 2.750' },
      { label: 'Brede dakkapel, Hilversum', scope: 'Complete renovatie: zijwangen, boeiwerk, zink en EPDM', price: '€ 5.200' },
      { label: 'Dubbele dakkapel, Almere', scope: 'Twee dakjes EPDM + herstel waterslagen', price: '€ 2.100' },
    ],
    sections: [],
    faqs: [
      {
        q: 'Wanneer is een dakkapel aan renovatie toe?',
        a: 'Let op afbladderend schilderwerk, zachte plekken in boeidelen, mos op het dakje en kieren bij de aansluiting met het dakvlak. Lekkage begint bij een dakkapel vrijwel altijd in het zinkwerk of de hoeken. Bent u er op tijd bij, dan blijft het bij renovatie in plaats van kostbare vervanging.',
      },
      {
        q: 'Gaat renoveren zonder vergunning?',
        a: 'Ja — renovatie binnen de bestaande afmetingen is vergunningsvrij, ook het vervangen van dakbedekking, boeidelen en zijwangen. Alleen wanneer de dakkapel groter wordt of het aanzicht aan de voorzijde wezenlijk verandert, kan een omgevingsvergunning nodig zijn. Wij adviseren daarover vooraf.',
      },
    ],
    serviceSlug: 'dakreparatie',
  },
  {
    slug: 'dakgoot',
    metaTitle: 'Dakgoot vervangen kosten 2026: prijs per meter | Roofora',
    metaDescription:
      'Wat kost een dakgoot vervangen? Prijzen per meter voor zink, kunststof en aluminium, inclusief montage. Bekijk de tabel en vraag direct uw vaste prijs op.',
    h1: 'Dakgoot vervangen: kosten per meter in 2026',
    intro:
      'De prijs van een nieuwe dakgoot wordt bepaald door het materiaal, de lengte en de hoogte van de gevel. Hieronder de actuele meterprijzen inclusief montage, plus de factoren die het verschil maken.',
    directAnswer:
      'Een dakgoot vervangen kost in 2026 gemiddeld €45 tot €95 per strekkende meter, inclusief demontage, beugels en montage. Kunststof is het voordeligst (€45–60), zink de duurzaamste keuze (€65–95). Voor een rijwoning met 12 meter goot betaalt u dus €700 tot €1.150 all-in.',
    materialIds: ['dakgoot-kunststof', 'dakgoot-zink'],
    priceTableCaption: 'Indicatieve prijzen per strekkende meter, inclusief montage en afvoer oude goot (2026).',
    factors: [
      {
        title: 'Materiaal',
        text: 'Kunststof gaat 15 tot 25 jaar mee en is het voordeligst. Zink haalt 30 tot 50 jaar en past bij vrijwel elke Nederlandse woning. Aluminium zit ertussenin. Bij jaren-30 en monumentale woningen adviseren wij zink.',
      },
      {
        title: 'Hemelwaterafvoeren',
        text: 'Nieuwe afvoerpijpen kosten €95 tot €175 per stuk, inclusief montage en aansluiting op de riolering of regenton. Vervang ze gelijk met de goot: de koppelstukken zijn dan nieuw en gegarandeerd dicht.',
      },
      {
        title: 'Gevelhoogte en bereikbaarheid',
        text: 'Goten op de tweede verdieping of hoger vragen steiger of hoogwerker. Bij een rijwoning met goot op zes meter volstaat meestal een ladderlift; dat verschil zie je direct terug in de totaalprijs.',
      },
      {
        title: 'Bakgoot of mastgoot',
        text: 'Een klassieke houten bakgoot renoveren — nieuw zink ín de bestaande bak, herstel van gootklossen — is specialistisch werk en kost €125 tot €225 per meter, afhankelijk van de staat van het hout.',
      },
    ],
    examples: [
      { label: 'Rijwoning, Zaanstad', scope: '11 meter zinken goot voor + achter, 2 nieuwe afvoeren', price: '€ 1.180' },
      { label: 'Hoekwoning, Den Haag', scope: '16 meter kunststof goot rondom, 3 afvoeren', price: '€ 1.250' },
      { label: 'Jaren-30 woning, Hilversum', scope: '8 meter bakgoot: nieuw zink en herstel gootklossen', price: '€ 1.450' },
    ],
    sections: [],
    faqs: [
      {
        q: 'Wat kost het vervangen van een dakgoot bij een rijtjeshuis?',
        a: 'Een rijtjeshuis heeft doorgaans 10 tot 14 meter goot (voor- en achterzijde samen). Met kunststof betaalt u dan €550 tot €850, met zink €750 tot €1.350 — inclusief demontage, nieuwe beugels op afschot en montage. Nieuwe hemelwaterafvoeren kosten €95 tot €175 per stuk extra.',
      },
      {
        q: 'Kan alleen een deel van de dakgoot vervangen worden?',
        a: 'Bij kunststof en aluminium kan dat goed: delen zijn koppelbaar. Bij zink ligt het gevoeliger, omdat nieuwe en oude naden spanning opbouwen; een deelreparatie kan, maar bij zink ouder dan dertig jaar is volledig vervangen meestal verstandiger. Wij adviseren eerlijk wat de goot nodig heeft.',
      },
    ],
    serviceSlug: 'dakgoot',
  },
];

export function getKostenPage(slug: string): KostenPage | undefined {
  return kostenPages.find((k) => k.slug === slug);
}

export const kostenSlugs = kostenPages.map((k) => k.slug);
