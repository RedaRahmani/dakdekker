import type { Service } from './types';

/**
 * P1 money pages (blueprint §2, month 1–2).
 * URL = keyword, one page = one intent. P2/P3 pages follow in Phase 2.
 */
export const services: Service[] = [
  // ─────────────────────────────────────────────── SPOED
  {
    slug: 'daklekkage',
    name: 'Daklekkage verhelpen',
    category: 'spoed',
    primaryKeyword: 'daklekkage',
    volume: 1400,
    metaTitle: 'Daklekkage? Binnen 24 uur verholpen | Roofora',
    metaDescription:
      'Daklekkage? Roofora staat binnen 24 uur op uw dak. Eerst een vaste prijs, dan pas repareren — met garantie. Bel direct of app een foto van de lekkage.',
    h1: 'Daklekkage? Binnen 24 uur verholpen',
    intro:
      'Een lekkend dak wacht niet — en Roofora ook niet. Onze dakdekkers sporen de oorzaak op met digitale lekdetectie, geven u ter plekke een vaste prijs en dichten het lek nog dezelfde dag. U ontvangt na afloop een fotorapport en garantie op de reparatie.',
    excerpt:
      'Lekkage opsporen én verhelpen binnen 24 uur, met vaste prijs vooraf en garantie op de reparatie.',
    usps: [
      'Binnen 24 uur op locatie, ook in het weekend',
      'Eerst een vaste prijs, dan pas repareren',
      'Digitale lekdetectie: wij vinden ook verborgen lekkages',
      'Fotorapport van de reparatie in uw mailbox',
      'Garantie op iedere lekkagereparatie',
    ],
    processSteps: [
      {
        title: 'Bel of app ons',
        text: 'Stuur via WhatsApp direct een foto van de lekkage. U hoort binnen 15 minuten wanneer wij er zijn.',
      },
      {
        title: 'Lekdetectie op locatie',
        text: 'Onze dakdekker spoort de oorzaak op — vaak zit het lek ergens anders dan de vochtplek doet vermoeden.',
      },
      {
        title: 'Vaste prijs ter plekke',
        text: 'U krijgt de prijs zwart-op-wit vóórdat wij beginnen. Geen verrassingen achteraf.',
      },
      {
        title: 'Directe reparatie',
        text: 'In ruim 90% van de gevallen verhelpen wij de lekkage in hetzelfde bezoek.',
      },
      {
        title: 'Fotorapport & garantie',
        text: 'U ontvangt een digitaal rapport met foto’s van de reparatie en uw garantiebewijs.',
      },
    ],
    price: { min: 150, max: 450, unit: 'per reparatie', note: 'Inclusief voorrijden en materiaal bij standaard reparaties.' },
    faqs: [
      {
        q: 'Wat kost het verhelpen van een daklekkage?',
        a: 'Een standaard lekkagereparatie kost gemiddeld €150 tot €450, afhankelijk van de oorzaak en de bereikbaarheid van het lek. Kleine reparaties, zoals een gescheurde dakpan of een losgelaten loodslab, zitten aan de onderkant van die bandbreedte. U ontvangt na de inspectie altijd eerst een vaste prijs, voordat wij beginnen.',
      },
      {
        q: 'Hoe snel kan een dakdekker bij een lekkage komen?',
        a: 'Bij daklekkage staan wij binnen 24 uur bij u op het dak, in ons hele werkgebied van Amsterdam tot Utrecht. Bij acute lekkage — water dat binnenstroomt — komt onze spoeddienst dezelfde dag en brengen wij het dak direct in veilige, waterdichte staat. Bel ons en u hoort meteen hoe laat wij er zijn.',
      },
      {
        q: 'Hoe vind ik de oorzaak van een daklekkage?',
        a: 'De vochtplek op uw plafond zit zelden recht onder het lek: water loopt langs balken en folie voordat het zichtbaar wordt. Onze dakdekkers gebruiken digitale lekdetectie en controleren de klassieke boosdoeners — loodslabben, nokvorsten, dakgoten, doorvoeren en aansluitingen — zodat we de échte oorzaak verhelpen, niet alleen het symptoom.',
      },
      {
        q: 'Dekt mijn verzekering de schade door daklekkage?',
        a: 'De gevolgschade — beschadigde plafonds, muren of vloeren — valt meestal onder uw opstal- of inboedelverzekering, zeker na storm. De reparatie van het dak zelf vergoedt de verzekeraar alleen bij een plotselinge oorzaak, zoals stormschade. Wij leveren standaard een fotorapport dat u direct bij uw verzekeraar kunt indienen.',
      },
      {
        q: 'Kan ik zelf iets doen tegen een lekkend dak?',
        a: 'Beperk eerst de schade binnen: zet emmers neer, verplaats spullen en prik een bol hangend plafond voorzichtig door om instorten te voorkomen. Het dak op klimmen raden wij af — zeker bij regen is dat gevaarlijk. Maak foto’s voor de verzekering en app ze ons: dan komen wij voorbereid en snel.',
      },
    ],
    related: ['dakreparatie', 'spoedservice', 'dakgoot'],
    kostenSlug: 'dak-vervangen',
    cta: 'spoed',
    priority: 'P1',
  },
  {
    slug: 'dakreparatie',
    name: 'Dakreparatie',
    category: 'spoed',
    primaryKeyword: 'dak reparatie',
    volume: 1800,
    metaTitle: 'Dakreparatie door erkende dakdekkers | Roofora',
    metaDescription:
      'Dak repareren? Roofora herstelt stormschade, kapotte dakpannen en lekkages — snel, met vaste prijs vooraf en garantie. Vraag een gratis dakinspectie aan.',
    h1: 'Dakreparatie: snel en vakkundig hersteld',
    intro:
      'Van een paar verschoven dakpannen tot stormschade of een verzakte dakgoot: Roofora repareert elk type dak. Na een gratis inspectie ontvangt u een vaste prijs, en onze erkende dakdekkers herstellen de schade meestal binnen enkele dagen — met garantie.',
    excerpt:
      'Elke dakschade vakkundig hersteld: dakpannen, plat dak, lood- en zinkwerk. Vaste prijs na gratis inspectie.',
    usps: [
      'Gratis dakinspectie met digitaal fotorapport',
      'Vaste prijs vóór de reparatie begint',
      'Erkende, VCA-gecertificeerde dakdekkers',
      'Reparatie van pannendaken én platte daken',
      'Garantie op alle reparaties',
    ],
    processSteps: [
      {
        title: 'Plan een gratis inspectie',
        text: 'Vertel ons wat er aan de hand is, of stuur foto’s via WhatsApp. Wij plannen de inspectie binnen twee werkdagen.',
      },
      {
        title: 'Inspectie & fotorapport',
        text: 'Wij controleren het hele dak — niet alleen de zichtbare schade — en leggen alles vast in een digitaal rapport.',
      },
      {
        title: 'Vaste prijs',
        text: 'U ontvangt dezelfde dag een heldere offerte met een vaste prijs. Geen stelposten, geen kleine lettertjes.',
      },
      {
        title: 'Reparatie',
        text: 'Onze dakdekkers voeren de reparatie uit en laten het dak én de omgeving netjes achter.',
      },
      {
        title: 'Oplevering & garantie',
        text: 'U krijgt foto’s van het resultaat en garantie op het uitgevoerde werk.',
      },
    ],
    price: { min: 150, max: 750, unit: 'per reparatie', note: 'Afhankelijk van omvang; grotere herstelwerken op offertebasis.' },
    faqs: [
      {
        q: 'Wat kost een dakreparatie gemiddeld?',
        a: 'Kleine reparaties zoals het terugleggen of vervangen van enkele dakpannen kosten €150 tot €300. Herstel van lood- en zinkwerk of een beschadigd plat dak ligt tussen €250 en €750. Grotere stormschade begroten wij na een gratis inspectie met een vaste prijs, zodat u nooit voor verrassingen staat.',
      },
      {
        q: 'Hoe snel kan mijn dak gerepareerd worden?',
        a: 'Na uw aanvraag plannen wij de gratis inspectie binnen twee werkdagen. Kleine reparaties voeren wij vaak direct tijdens dat bezoek uit. Voor grotere reparaties staat ons team gemiddeld binnen één week op uw dak. Is het spoed, bijvoorbeeld na een storm? Dan schakelt onze 24/7 spoedservice dezelfde dag.',
      },
      {
        q: 'Repareren of toch het hele dak vervangen?',
        a: 'Een goede vuistregel: is minder dan een kwart van het dakvlak beschadigd en is de onderconstructie gezond, dan is repareren vrijwel altijd voordeliger. Bij een dak ouder dan veertig jaar met terugkerende lekkages rekenen wij beide scenario’s voor u door, inclusief kosten per m², zodat u zelf de afweging maakt.',
      },
      {
        q: 'Valt stormschade aan mijn dak onder de verzekering?',
        a: 'Ja, bij windkracht 7 of hoger vergoedt uw opstalverzekering doorgaans zowel de dakschade als de gevolgschade, minus het eigen risico. Belangrijk is dat u de schade snel laat vastleggen. Ons inspectierapport met foto’s en een gespecificeerde offerte wordt door alle Nederlandse verzekeraars geaccepteerd als schadeonderbouwing.',
      },
      {
        q: 'Geven jullie garantie op dakreparaties?',
        a: 'Ja. Op reparaties geven wij standaard garantie op zowel het materiaal als het vakwerk, vastgelegd in uw digitale opleverrapport. Blijkt de reparatie binnen de garantietermijn toch niet afdoende, dan komen wij kosteloos terug. Zo weet u zeker dat een reparatie van Roofora een oplossing is, geen tijdelijke pleister.',
      },
    ],
    related: ['daklekkage', 'dakpannen-vervangen', 'dakgoot'],
    kostenSlug: 'dak-vervangen',
    cta: 'spoed',
    priority: 'P1',
  },
  {
    slug: 'spoedservice',
    name: 'Spoedservice 24/7',
    category: 'spoed',
    primaryKeyword: 'spoed dakdekker',
    volume: 300,
    metaTitle: 'Spoed dakdekker nodig? 24/7 bereikbaar | Roofora',
    metaDescription:
      'Acute daklekkage of stormschade? De spoeddienst van Roofora is 24/7 bereikbaar en maakt uw dak dezelfde dag waterdicht. Bel nu — wij zijn onderweg.',
    h1: 'Spoedservice: 24/7 een dakdekker onderweg',
    intro:
      'Stroomt er water naar binnen of heeft de storm uw dak beschadigd? Bel onze spoedlijn. Een dakdekker van Roofora is 24 uur per dag, 7 dagen per week beschikbaar en maakt uw dak dezelfde dag wind- en waterdicht. De definitieve reparatie plannen we direct in.',
    excerpt:
      'Acute lekkage of stormschade? Onze spoeddienst is dag en nacht bereikbaar en maakt uw dak dezelfde dag waterdicht.',
    usps: [
      'Dag en nacht bereikbaar, ook in het weekend',
      'Dezelfde dag wind- en waterdicht',
      'Duidelijk spoedtarief, vooraf gecommuniceerd',
      'Noodafdichting + definitieve reparatie uit één hand',
      'Rapportage voor uw verzekeraar inbegrepen',
    ],
    processSteps: [
      {
        title: 'Bel de spoedlijn',
        text: 'U krijgt direct een dakdekker aan de lijn — geen callcenter. Samen bepalen we hoe urgent de situatie is.',
      },
      {
        title: 'Wij komen dezelfde dag',
        text: 'Binnen ons werkgebied staat er dezelfde dag een team op uw dak, bij acute nood vaak binnen enkele uren.',
      },
      {
        title: 'Noodafdichting',
        text: 'Wij stoppen het water direct met professionele noodafdekking en stellen losse delen veilig.',
      },
      {
        title: 'Definitieve reparatie',
        text: 'Zodra het dak veilig is, plannen we de definitieve reparatie en ontvangt u een vaste prijs.',
      },
    ],
    price: { min: 195, max: 495, unit: 'per spoedbezoek', note: 'Inclusief voorrijden, eerste werkuur en noodafdichtingsmateriaal.' },
    faqs: [
      {
        q: 'Wat kost een spoed dakdekker?',
        a: 'Een spoedbezoek inclusief voorrijden, het eerste werkuur en noodafdichtingsmateriaal kost bij ons €195 tot €495, afhankelijk van tijdstip en omvang. Wij noemen het tarief altijd telefonisch vóórdat we vertrekken. De definitieve reparatie offreren wij daarna apart met een vaste prijs, zodat u per stap de controle houdt.',
      },
      {
        q: 'Hoe snel is de spoeddienst bij mij?',
        a: 'Onze spoeddienst rijdt vanuit meerdere punten in de Randstad en staat bij acute lekkage of stormschade meestal binnen twee tot vier uur op locatie, dag en nacht. Aan de telefoon hoort u direct de verwachte aankomsttijd. Ondertussen krijgt u van ons praktische instructies om de schade binnen te beperken.',
      },
      {
        q: 'Wat doen jullie bij een noodafdichting precies?',
        a: 'Wij dekken het beschadigde dakvlak professioneel af met stormvast zeil of noodbitumen, zetten losse dakpannen en zinkwerk vast en voeren waar mogelijk een eerste reparatie uit. Daarmee is uw woning direct wind- en waterdicht. Vervolgens ontvangt u foto’s van de situatie plus een vaste prijs voor definitief herstel.',
      },
      {
        q: 'Is bellen beter dan een formulier invullen bij spoed?',
        a: 'Ja — bel bij acute schade altijd direct. Aan de telefoon schatten wij de urgentie in, geven we u meteen veiligheidsinstructies en plannen we de rit. Een formulier is prima voor niet-urgente vragen, maar bij binnenstromend water telt elke minuut. Onze spoedlijn wordt dag en nacht opgenomen door een dakdekker.',
      },
      {
        q: 'Betaalt de verzekering het spoedherstel?',
        a: 'Bij stormschade vanaf windkracht 7 vergoeden de meeste opstalverzekeringen zowel de noodafdichting als de definitieve reparatie. Verzekeraars verwachten juist dat u de schade snel laat beperken — wacht dus niet af. Wij leveren standaard een rapport met foto’s, datum en weersomstandigheden dat u direct kunt indienen.',
      },
    ],
    related: ['daklekkage', 'dakreparatie'],
    kostenSlug: 'dak-vervangen',
    cta: 'spoed',
    priority: 'P1',
  },

  // ─────────────────────────────────────────────── RENOVATIE / VERVANGEN
  {
    slug: 'dakpannen-vervangen',
    name: 'Dakpannen vervangen',
    category: 'renovatie',
    primaryKeyword: 'dakpannen vervangen',
    volume: 2510,
    metaTitle: 'Dakpannen vervangen: vaste prijs per m² | Roofora',
    metaDescription:
      'Dakpannen vervangen? Roofora legt uw pannendak opnieuw met keramische of betonnen pannen. Vaste prijs per m², inclusief panlatten en afvoer. Gratis inspectie.',
    h1: 'Dakpannen vervangen: vakwerk met een vaste prijs per m²',
    intro:
      'Poreuze, gescheurde of verschoven dakpannen? Dan is het dak toe aan vernieuwing. Roofora vervangt uw dakpannen inclusief panlatten, folie en loodwerk — met een vaste prijs per vierkante meter en de keuze uit keramische en betonnen pannen van A-merken.',
    excerpt:
      'Nieuw pannendak inclusief panlatten, folie en loodwerk. Keramisch of beton, met vaste prijs per m².',
    usps: [
      'Vaste prijs per m², inclusief afvoer oude pannen',
      'Keramische en betonnen pannen van A-merken',
      'Panlatten, tengels en dakfolie standaard vernieuwd',
      'Combineer met dakisolatie en pak ISDE-subsidie mee',
      '15 jaar garantie op het complete pannendak',
    ],
    processSteps: [
      {
        title: 'Gratis dakinspectie',
        text: 'Wij beoordelen pannen, panlatten en onderconstructie en meten het dak exact in.',
      },
      {
        title: 'Advies & vaste offerte',
        text: 'U kiest de pan (keramisch of beton, kleur en model); wij offreren een vaste prijs per m².',
      },
      {
        title: 'Oude dak eraf',
        text: 'Oude pannen en latten verwijderen wij en voeren wij gescheiden af. Herbruikbare pannen krijgen een tweede leven.',
      },
      {
        title: 'Opbouw nieuw dak',
        text: 'Nieuwe folie, tengels en panlatten, daarna de nieuwe pannen — strak gelegd en verankerd volgens de norm.',
      },
      {
        title: 'Loodwerk & afwerking',
        text: 'Nokvorsten, loodslabben en aansluitingen werken wij af; het resultaat controleren we samen met u.',
      },
    ],
    price: { min: 65, max: 120, unit: 'per m²', note: 'Inclusief arbeid, panlatten, folie en afvoer; exclusief steiger bij hoge daken.' },
    faqs: [
      {
        q: 'Wat kost dakpannen vervangen per m²?',
        a: 'Dakpannen vervangen kost gemiddeld €65 tot €120 per m², inclusief sloop, afvoer, nieuwe panlatten, dakfolie en arbeid. Betonpannen zitten aan de onderkant van die bandbreedte, keramische pannen aan de bovenkant. Voor een gemiddelde rijwoning van 60 m² komt dat neer op €3.900 tot €7.200, inclusief btw.',
      },
      {
        q: 'Hoe lang duurt het vervangen van dakpannen?',
        a: 'Een gemiddeld rijtjeshuis van 50 tot 70 m² doen wij in twee tot drie werkdagen, inclusief het vernieuwen van panlatten en folie. Een vrijstaande woning of een dak met dakkapellen en schoorstenen kost drie tot vijf dagen. Uw woning blijft tijdens de werkzaamheden gewoon bewoonbaar en elke avond waterdicht.',
      },
      {
        q: 'Wanneer zijn dakpannen aan vervanging toe?',
        a: 'Dakpannen gaan 40 tot 80 jaar mee, maar let op deze signalen: poreuze of afschilferende pannen, veel mosgroei die vocht vasthoudt, regelmatig verschoven of gebroken pannen en lekkages na storm. Zijn de panlatten of de folie versleten, dan is volledig vervangen verstandiger dan blijven repareren. Onze gratis inspectie geeft uitsluitsel.',
      },
      {
        q: 'Kies ik keramische of betonnen dakpannen?',
        a: 'Keramische pannen gaan 60 tot 80 jaar mee, behouden hun kleur en ogen klassiek — ideaal voor jaren-30 woningen. Betonpannen zijn zo’n 30% voordeliger, gaan 40 tot 50 jaar mee en zijn er in veel moderne vormen. Beide leggen wij met dezelfde garantie; wij adviseren op basis van uw woning en budget.',
      },
      {
        q: 'Is dakpannen vervangen combineren met isoleren slim?',
        a: 'Ja, dit is hét moment: het dakbeschot ligt toch open, waardoor isoleren aan de buitenzijde relatief goedkoop wordt. U bespaart direct op uw energierekening, verhoogt het wooncomfort en profiteert van ISDE-subsidie. In één klus stijgt bovendien het energielabel van uw woning — gunstig bij verkoop.',
      },
    ],
    related: ['dakreparatie', 'dakisolatie'],
    kostenSlug: 'dakpannen-vervangen',
    cta: 'plan',
    priority: 'P1',
  },

  // ─────────────────────────────────────────────── MATERIALEN
  {
    slug: 'bitumen-dakbedekking',
    name: 'Bitumen dakbedekking',
    category: 'materialen',
    primaryKeyword: 'bitumen dakbedekking',
    volume: 4410,
    metaTitle: 'Bitumen dakbedekking: prijs per m² & aanleg | Roofora',
    metaDescription:
      'Bitumen dakbedekking voor uw platte dak: sterk, betaalbaar en 100% waterdicht. Roofora legt tweelaags bitumen met 10 jaar garantie. Bereken uw prijs per m².',
    h1: 'Bitumen dakbedekking: sterk, betaalbaar en 100% waterdicht',
    intro:
      'Bitumen is al decennia de meest gekozen dakbedekking voor platte daken in Nederland — betaalbaar, bewezen en bij vakkundige aanleg minstens 25 jaar waterdicht. Roofora brandt tweelaags bitumen op woningen, uitbouwen, garages en bedrijfspanden, met 10 jaar garantie.',
    excerpt:
      'De bewezen keuze voor platte daken: tweelaags gebrand bitumen, 25+ jaar levensduur, 10 jaar garantie.',
    usps: [
      'Tweelaags systeem: extra zekerheid op naden en randen',
      'Prijs vanaf €55 per m², inclusief arbeid',
      'Ook overlagen mogelijk: nieuwe laag over uw huidige dak',
      'Geschikt voor woning, uitbouw, garage en bedrijfspand',
      '10 jaar verzekerde garantie op materiaal en aanleg',
    ],
    processSteps: [
      {
        title: 'Inspectie & opmeten',
        text: 'Wij beoordelen de huidige dakbedekking, de afschot en de dakranden, en meten het dak exact in.',
      },
      {
        title: 'Advies: overlagen of vernieuwen',
        text: 'Is de ondergrond gezond, dan volstaat overlagen — dat scheelt sloop- en afvoerkosten. Wij adviseren eerlijk.',
      },
      {
        title: 'Voorbereiding',
        text: 'Oude bedekking verwijderen of egaliseren, dakranden en doorvoeren voorbereiden, eventueel afschot corrigeren.',
      },
      {
        title: 'Tweelaags branden',
        text: 'Onderlaag mechanisch bevestigd of gebrand, toplaag vol en zat gebrand met leislag-afwerking.',
      },
      {
        title: 'Oplevering & garantie',
        text: 'Wij controleren alle naden en aansluitingen, ruimen alles op en u ontvangt 10 jaar garantie.',
      },
    ],
    price: { min: 55, max: 90, unit: 'per m²', note: 'Tweelaags systeem inclusief arbeid; overlagen vanaf €40 per m².' },
    faqs: [
      {
        q: 'Wat kost bitumen dakbedekking per m²?',
        a: 'Nieuwe tweelaagse bitumen dakbedekking kost €55 tot €90 per m², inclusief arbeid en materiaal. Kan uw bestaande dak worden overlaagd, dan bent u voordeliger uit: vanaf circa €40 per m². Voor een plat dak van 30 m² betaalt u dus €1.650 tot €2.700 — de exacte prijs hangt af van dakranden, doorvoeren en bereikbaarheid.',
      },
      {
        q: 'Hoe lang gaat een bitumen dak mee?',
        a: 'Tweelaags bitumen gaat bij vakkundige aanleg 25 tot 30 jaar mee, mits het dak goed afwatert en u het elke paar jaar laat controleren. De toplaag met leislag beschermt tegen uv-straling. Met periodiek onderhoud — naden nalopen, bladeren verwijderen — haalt een bitumen dak regelmatig 35 jaar.',
      },
      {
        q: 'Is bitumen of EPDM beter voor mijn platte dak?',
        a: 'Bitumen is voordeliger in aanschaf en eenvoudig plaatselijk te repareren; EPDM gaat langer mee (30 tot 50 jaar) en is onderhoudsarmer. Voor grotere daken met veel doorvoeren kiest men vaak bitumen, voor daken die decennia zorgeloos moeten blijven EPDM. Wij leggen beide en rekenen graag beide scenario’s voor u door.',
      },
      {
        q: 'Kan er een nieuwe laag bitumen over de oude heen?',
        a: 'Ja, overlagen kan als de bestaande laag droog, vlak en goed hechtend is en de dakconstructie het extra gewicht aankan — dat beoordelen wij tijdens de gratis inspectie. U bespaart sloop- en stortkosten en het dak is sneller klaar. Bij blazen, ingesloten vocht of een derde laag adviseren wij volledig vernieuwen.',
      },
      {
        q: 'Is een bitumen dak geschikt voor zonnepanelen?',
        a: 'Zeker. Op bitumen plaatsen wij zonnepanelen met ballastframes, zonder het dak te doorboren. Belangrijk is wel dat de dakbedekking nog minimaal vijftien jaar meekan — panelen tussentijds verwijderen voor dakrenovatie is kostbaar. Twijfelt u? Dan combineren we de nieuwe dakbedekking en de voorbereiding voor panelen in één klus.',
      },
    ],
    related: ['epdm-dak', 'dakreparatie'],
    kostenSlug: 'plat-dak',
    cta: 'plan',
    priority: 'P1',
  },
  {
    slug: 'epdm-dak',
    name: 'EPDM dakbedekking',
    category: 'materialen',
    primaryKeyword: 'epdm dak',
    volume: 1900,
    metaTitle: 'EPDM dak: 30+ jaar waterdicht | Roofora',
    metaDescription:
      'Een EPDM dak gaat 30 tot 50 jaar mee, vrijwel zonder onderhoud. Roofora legt EPDM in één naadloos stuk, met 15 jaar garantie. Bereken direct uw prijs.',
    h1: 'EPDM dakbedekking: 30+ jaar een zorgeloos plat dak',
    intro:
      'EPDM-rubber is de modernste dakbedekking voor platte daken: in één stuk gelegd, dus zonder naden, bestand tegen uv en temperatuurschommelingen, en 30 tot 50 jaar levensduur zonder noemenswaardig onderhoud. Roofora is gecertificeerd EPDM-verwerker en geeft 15 jaar garantie.',
    excerpt:
      'Naadloos rubberen dak met 30–50 jaar levensduur en vrijwel geen onderhoud. Dé duurzame keuze voor plat dak.',
    usps: [
      'Uit één stuk: geen naden, dus geen zwakke plekken',
      '30 tot 50 jaar levensduur, vrijwel onderhoudsvrij',
      '100% recyclebaar en koudgelegd — geen open vuur op uw dak',
      'Ideale ondergrond voor zonnepanelen en groendak',
      '15 jaar garantie door gecertificeerde verwerkers',
    ],
    processSteps: [
      {
        title: 'Opmeten & maatwerk',
        text: 'Wij meten uw dak exact in; het EPDM-membraan wordt op maat geleverd, in één stuk tot wel 100 m².',
      },
      {
        title: 'Ondergrond voorbereiden',
        text: 'De oude bedekking verwijderen wij of maken wij vlak; de ondergrond moet droog, schoon en glad zijn.',
      },
      {
        title: 'Verlijmen',
        text: 'Het membraan verlijmen wij koud en vollak op de ondergrond — zonder branders, dus zonder brandrisico.',
      },
      {
        title: 'Randen & doorvoeren',
        text: 'Dakranden, hemelwaterafvoeren en doorvoeren werken wij af met prefab EPDM-hoeken en -manchetten.',
      },
      {
        title: 'Controle & garantie',
        text: 'Na een volledige controle ontvangt u het garantiecertificaat: 15 jaar op materiaal en verwerking.',
      },
    ],
    price: { min: 70, max: 110, unit: 'per m²', note: 'Inclusief lijmen, randafwerking en arbeid; exclusief sloop oude bedekking.' },
    faqs: [
      {
        q: 'Wat kost een EPDM dak per m²?',
        a: 'EPDM dakbedekking kost €70 tot €110 per m², inclusief membraan, lijm, randafwerking en arbeid. Moet de oude dakbedekking eerst verwijderd worden, reken dan op €10 tot €20 per m² extra. Voor een uitbouw of garage van 25 m² betaalt u dus circa €1.750 tot €2.750, inclusief btw en garantie.',
      },
      {
        q: 'Hoe lang gaat EPDM dakbedekking mee?',
        a: 'EPDM heeft een bewezen levensduur van 30 tot 50 jaar. Het rubber blijft elastisch bij vorst én hitte, is volledig uv-bestendig en kent geen naden die kunnen loslaten. Onderhoud beperkt zich tot het schoonhouden van de afvoeren. Daarmee is EPDM over de hele levensduur gerekend vaak de goedkoopste dakbedekking.',
      },
      {
        q: 'Waarom EPDM in plaats van bitumen kiezen?',
        a: 'EPDM gaat 1,5 tot 2 keer langer mee dan bitumen, wordt zonder open vuur gelegd en is bij daken tot 100 m² volledig naadloos. Bitumen is in aanschaf voordeliger. Rekent u over 40 jaar, dan wint EPDM vrijwel altijd: één keer leggen in plaats van twee keer bitumen vernieuwen.',
      },
      {
        q: 'Kan EPDM over mijn oude dakbedekking heen?',
        a: 'In veel gevallen wel: is de bestaande bitumenlaag vlak, droog en goed hechtend, dan lijmen wij het EPDM-membraan er direct overheen met een scheidingslaag waar nodig. Dat bespaart sloopkosten. Bij blazen, vocht in de constructie of onvoldoende dakrandhoogte adviseren wij eerst kaal maken — dat beoordelen we gratis.',
      },
      {
        q: 'Is EPDM geschikt voor zonnepanelen of een groendak?',
        a: 'EPDM is er zelfs de ideale ondergrond voor. Het membraan is wortelbestendig, dus direct geschikt als basis voor een sedumdak, en draagt ballastsystemen voor zonnepanelen zonder doorboring. Omdat EPDM 30 tot 50 jaar meegaat, hoeft u de panelen of het groendak tussentijds niet te verwijderen voor dakonderhoud.',
      },
    ],
    related: ['bitumen-dakbedekking', 'dakisolatie'],
    kostenSlug: 'plat-dak',
    cta: 'plan',
    priority: 'P1',
  },

  // ─────────────────────────────────────────────── ISOLATIE
  {
    slug: 'dakisolatie',
    name: 'Dakisolatie',
    category: 'isolatie',
    primaryKeyword: 'dakisolatie',
    volume: 2400,
    metaTitle: 'Dakisolatie: kosten, subsidie & rendement | Roofora',
    metaDescription:
      'Via het dak verdwijnt tot 30% van uw warmte. Roofora isoleert hellende en platte daken mét ISDE-subsidie. Bereken uw prijs en besparing in 2 minuten.',
    h1: 'Dakisolatie: tot 30% minder stoken, mét ISDE-subsidie',
    intro:
      'Een ongeïsoleerd dak is de grootste warmtelek van uw woning: tot 30% van uw stookkosten verdwijnt door het dak. Roofora isoleert hellende daken van binnenuit of buitenaf en platte daken tijdens de dakrenovatie — inclusief subsidieadvies en aanvraaghulp voor de ISDE.',
    excerpt:
      'Dak isoleren met Rd 3,5+ isolatie: direct lagere energiekosten, meer comfort en ISDE-subsidie.',
    usps: [
      'Tot 30% besparing op uw energierekening',
      'ISDE-subsidie: wij regelen de aanvraag voor u',
      'Isolatie van binnenuit, buitenaf of via het platte dak',
      'Rd-waarde 3,5 of hoger — voldoet aan de subsidienorm',
      'Beter energielabel: meerwaarde bij verkoop',
    ],
    processSteps: [
      {
        title: 'Gratis isolatie-advies',
        text: 'Wij bekijken uw dak, zolder en ventilatie en adviseren de beste methode: binnenzijde, buitenzijde of plat dak.',
      },
      {
        title: 'Offerte + subsidieberekening',
        text: 'U ontvangt een vaste prijs én de te verwachten ISDE-subsidie en jaarlijkse besparing, zwart-op-wit.',
      },
      {
        title: 'Uitvoering',
        text: 'Isoleren van binnenuit duurt één tot twee dagen; buitenzijde-isolatie combineren we met nieuwe dakbedekking.',
      },
      {
        title: 'Ventilatie & afwerking',
        text: 'Wij borgen dampremming en ventilatie — cruciaal tegen condens — en werken alles strak af.',
      },
      {
        title: 'Subsidie aanvragen',
        text: 'Na oplevering ontvangt u alle documenten en dienen wij desgewenst de ISDE-aanvraag voor u in.',
      },
    ],
    price: { min: 45, max: 130, unit: 'per m²', note: 'Binnenzijde €45–80, buitenzijde (incl. nieuwe bedekking) €90–130 per m², vóór aftrek subsidie.' },
    faqs: [
      {
        q: 'Wat kost dakisolatie per m²?',
        a: 'Isolatie aan de binnenzijde van een hellend dak kost €45 tot €80 per m². Isoleren aan de buitenzijde, inclusief nieuwe dakbedekking, kost €90 tot €130 per m². Een plat dak isoleren tijdens renovatie kost €50 tot €85 per m² extra. Daar gaat de ISDE-subsidie van circa €19 per m² nog vanaf.',
      },
      {
        q: 'Hoeveel subsidie krijg ik op dakisolatie in 2026?',
        a: 'Via de ISDE-regeling ontvangt u als woningeigenaar circa €19 per m² geïsoleerd dakoppervlak, bij minimaal 20 m² en een Rd-waarde van 3,5 of hoger. Combineert u het met een tweede maatregel, zoals vloerisolatie of een warmtepomp, dan verdubbelt het tarief ongeveer. Wij leveren alle documenten en helpen bij de aanvraag.',
      },
      {
        q: 'Wat levert dakisolatie op aan besparing?',
        a: 'Voor een gemiddelde tussenwoning met ongeïsoleerd hellend dak scheelt dakisolatie al snel €400 tot €700 per jaar aan gaskosten, bij de huidige tarieven. De investering verdient zich daarmee doorgaans in vijf tot acht jaar terug. Daarnaast stijgt het comfort direct: koelere zomers op zolder, warmere winters.',
      },
      {
        q: 'Isoleer ik mijn dak beter van binnen of van buiten?',
        a: 'Binnenzijde-isolatie is voordeliger en snel geregeld, maar verkleint de zolderruimte iets en vraagt goede dampremming. Buitenzijde-isolatie is de beste oplossing als de dakbedekking tóch vervangen wordt: de constructie blijft warm, koudebruggen verdwijnen en uw zolder blijft intact. Wij adviseren op basis van de staat van uw dak.',
      },
      {
        q: 'Heeft dakisolatie nut bij een plat dak?',
        a: 'Juist bij platte daken is winst te halen: veel naoorlogse aanbouwen en woningen hebben nauwelijks isolatie. Wij isoleren plat dak bovenop de constructie (warm dak) tijdens het vernieuwen van de dakbedekking — de enige bouwkundig veilige methode. Nooit isoleren aan de binnenzijde van een plat dak zonder advies: condensrisico.',
      },
    ],
    related: ['dakpannen-vervangen', 'epdm-dak'],
    kostenSlug: 'dakisolatie',
    cta: 'plan',
    priority: 'P1',
  },

  // ─────────────────────────────────────────────── DETAIL & LOODWERK
  {
    slug: 'dakgoot',
    name: 'Dakgoot vervangen & repareren',
    category: 'detail',
    primaryKeyword: 'dakgoot vervangen',
    volume: 1500,
    metaTitle: 'Dakgoot vervangen of repareren | Roofora',
    metaDescription:
      'Lekkende of verzakte dakgoot? Roofora repareert en vervangt zinken, kunststof en aluminium dakgoten. Vaste prijs per meter, snel gepland. Vraag uw prijs op.',
    h1: 'Dakgoot vervangen of repareren: weer jaren droog',
    intro:
      'Een lekkende of overlopende dakgoot veroorzaakt vochtschade aan gevel, kozijnen en fundering — sluipenderwijs en duurder dan de goot zelf. Roofora repareert en vervangt zinken, kunststof en aluminium dakgoten in heel de Randstad, met een vaste prijs per meter.',
    excerpt:
      'Zinken, kunststof of aluminium dakgoten gerepareerd of vervangen, inclusief afvoeren. Vaste prijs per meter.',
    usps: [
      'Vaste prijs per strekkende meter, inclusief montage',
      'Zink, kunststof en aluminium — advies op maat',
      'Ook bakgoten en verholen goten (jaren-30 woningen)',
      'Hemelwaterafvoeren en vergaarbakken in één keer mee',
      'Reparatie vaak binnen één week gepland',
    ],
    processSteps: [
      {
        title: 'Inspectie van goot en afvoer',
        text: 'Wij controleren de goot, beugels, afschot en afvoeren en stellen vast: repareren of vervangen.',
      },
      {
        title: 'Vaste prijs per meter',
        text: 'U ontvangt een offerte met vaste meterprijs, inclusief materiaal, montage en afvoer van de oude goot.',
      },
      {
        title: 'Demontage & montage',
        text: 'De oude goot verwijderen wij; nieuwe beugels stellen we op het juiste afschot, daarna monteren wij de goot.',
      },
      {
        title: 'Afvoeren & test',
        text: 'Hemelwaterafvoeren sluiten wij aan en we testen de hele lijn met water. Pas dan is de klus af.',
      },
    ],
    price: { min: 45, max: 95, unit: 'per meter', note: 'Kunststof vanaf €45, zink €65–95 per meter, inclusief montage.' },
    faqs: [
      {
        q: 'Wat kost een dakgoot vervangen per meter?',
        a: 'Een nieuwe dakgoot kost inclusief montage €45 tot €95 per strekkende meter: kunststof vanaf €45, aluminium rond €60 en zink — de duurzaamste keuze — €65 tot €95. Voor een rijwoning met 12 meter goot betaalt u dus circa €700 tot €1.150, inclusief demontage en afvoer van de oude goot.',
      },
      {
        q: 'Hoe weet ik of mijn dakgoot vervangen moet worden?',
        a: 'Vervangen is verstandig bij doorgeroeste of gescheurde naden, een goot die doorhangt ondanks nieuwe beugels, of zink ouder dan dertig jaar met meerdere reparaties. Loopt de goot alleen over bij regen, dan is reinigen of het afschot corrigeren vaak al genoeg. Onze inspectie geeft binnen een kwartier duidelijkheid.',
      },
      {
        q: 'Welk materiaal is het beste voor een dakgoot?',
        a: 'Zink is de Nederlandse standaard: 30 tot 50 jaar levensduur, vormvast en passend bij elke woning. Kunststof is het voordeligst maar gaat 15 tot 25 jaar mee en kan uitzetten. Aluminium is licht, roestvrij en zit er qua prijs tussenin. Bij monumentale en jaren-30 woningen adviseren wij vrijwel altijd zink.',
      },
      {
        q: 'Wat gebeurt er als ik een lekkende goot laat zitten?',
        a: 'Het lekwater loopt langs de gevel en trekt in metselwerk, kozijnen en uiteindelijk de fundering. Dat veroorzaakt vochtplekken binnen, houtrot in gootklossen en boeidelen, en in de winter vorstschade aan het voegwerk. Een gootreparatie van enkele honderden euro’s voorkomt zo herstelkosten die in de duizenden lopen.',
      },
      {
        q: 'Reinigen jullie dakgoten ook?',
        a: 'Ja. Wij reinigen dakgoten, controleren meteen naden, beugels en afvoeren en melden het eerlijk als een reparatie nodig is — of juist niet. Veel klanten kiezen voor een jaarlijkse onderhoudsbeurt in het najaar, na de bladval. Zo voorkomt u verstopping, overlopen en vorstschade in de winter.',
      },
    ],
    related: ['daklekkage', 'dakreparatie'],
    kostenSlug: 'dakgoot',
    cta: 'plan',
    priority: 'P1',
  },
];

export const serviceCategories: Record<string, { label: string; description: string }> = {
  spoed: {
    label: 'Spoed & reparatie',
    description: 'Lekkage of schade? Wij staan binnen 24 uur op uw dak.',
  },
  renovatie: {
    label: 'Vervangen & renovatie',
    description: 'Een compleet nieuw dak, gepland en uitgevoerd met vaste prijs.',
  },
  materialen: {
    label: 'Dakbedekking & materialen',
    description: 'Bitumen, EPDM of pannen — eerlijk advies per daktype.',
  },
  isolatie: {
    label: 'Isolatie & verduurzaming',
    description: 'Lagere energiekosten en subsidie, geregeld in één klus.',
  },
  detail: {
    label: 'Goten & detailwerk',
    description: 'Dakgoten, lood- en zinkwerk: de details die uw dak dicht houden.',
  },
  preventie: {
    label: 'Inspectie & onderhoud',
    description: 'Voorkom verrassingen met periodieke controle en onderhoud.',
  },
};

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export const serviceSlugs = services.map((s) => s.slug);
