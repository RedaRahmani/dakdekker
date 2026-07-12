import Link from 'next/link';
import PageHero from '../../../components/PageHero.jsx';
import CtaBanner from '../../../components/CtaBanner.jsx';
import FaqSection from '../../../components/FaqSection.jsx';
import { site } from '../../../src/data/site';

export const metadata = {
  title: 'Onze werkwijze: van inspectie tot garantie | Roofora',
  description:
    'Zo werkt Roofora: gratis dakinspectie, vaste prijs, strakke uitvoering, digitale oplevering en garantie. Bekijk het 5-stappenproces — geen verrassingen.',
  alternates: { canonical: '/werkwijze' },
  openGraph: {
    title: 'Onze werkwijze: van inspectie tot garantie | Roofora',
    description:
      'Gratis dakinspectie, vaste prijs, strakke uitvoering, digitale oplevering en garantie — het 5-stappenproces van Roofora.',
    url: `${site.url}/werkwijze`,
    type: 'website',
    locale: 'nl_NL',
    siteName: site.name,
  },
};

const stappen = [
  {
    title: 'Aanvraag & terugbelmoment',
    text: 'U belt, appt of vult het formulier in. Tijdens werkdagen belt een dakdekker — geen callcenter — u binnen 15 minuten terug om de situatie door te nemen en de inspectie in te plannen. Bij spoed komen wij dezelfde dag.',
  },
  {
    title: 'Gratis dakinspectie met fotorapport',
    text: 'Wij inspecteren het hele dak, niet alleen de plek waar u last van heeft. Alles wordt vastgelegd in een digitaal fotorapport dat u van ons krijgt — ook als u besluit niet met ons verder te gaan.',
  },
  {
    title: 'Vaste prijs, zwart-op-wit',
    text: 'U ontvangt een gespecificeerde offerte met één vaste totaalprijs: materiaal, arbeid, steiger en afvoer inbegrepen. Geen stelposten, geen aanbetaling. De prijs die u tekent is de prijs die u betaalt.',
  },
  {
    title: 'Uitvoering door eigen vakmensen',
    text: 'Onze eigen, VCA-gecertificeerde dakdekkers voeren het werk uit. Uw dak is elke avond wind- en waterdicht, de werkplek wordt elke dag opgeruimd en u heeft één vast aanspreekpunt tijdens de klus.',
  },
  {
    title: 'Digitale oplevering & garantie',
    text: 'Wij lopen het resultaat samen met u na. U ontvangt het opleverrapport met foto’s van al het uitgevoerde werk plus uw garantiebewijs. Pas als u tevreden bent, sturen wij de factuur.',
  },
];

const faqs = [
  {
    q: 'Wat kost de dakinspectie?',
    a: 'Niets — de inspectie inclusief digitaal fotorapport is gratis en vrijblijvend in ons hele werkgebied. Wij doen dit omdat een eerlijke prijs alleen mogelijk is als we het dak echt gezien hebben, en omdat u met het rapport ook zelf verder kunt.',
  },
  {
    q: 'Moet ik een aanbetaling doen?',
    a: 'Nee. Bij Roofora betaalt u pas na oplevering, wanneer het werk klaar is en u het opleverrapport heeft ontvangen. Alleen bij zeer grote projecten met veel materiaalinkoop spreken wij soms termijnen af — altijd achteraf per afgeronde fase, nooit vooraf.',
  },
  {
    q: 'Hoe snel kan het werk beginnen?',
    a: 'Spoedreparaties doen wij dezelfde dag, gewone reparaties meestal binnen één week. Voor grotere klussen zoals een compleet dak geldt een doorlooptijd van twee tot vier weken na akkoord, afhankelijk van het seizoen. In de offerte staat altijd een concrete startweek.',
  },
  {
    q: 'Wat als er tijdens het werk iets tegenvalt?',
    a: 'Dan hoort u het direct, met foto’s en een prijs vóórdat wij verder gaan. Verborgen gebreken — zoals rot dakbeschot onder oude pannen — kunnen voorkomen, maar mogen nooit als verrassing op de factuur staan. U beslist altijd zelf over meerwerk.',
  },
];

export default function WerkwijzePage() {
  return (
    <main>
      <PageHero
        crumbs={[{ label: 'Werkwijze' }]}
        h1="Zo werkt Roofora: vijf stappen, nul verrassingen"
        lead="Van eerste contact tot garantiebewijs: ons proces is erop gebouwd dat u op elk moment weet waar u aan toe bent. Dit zijn de vijf stappen die elke klus bij ons doorloopt."
      />

      <section className="section section-alt">
        <div className="container" style={{ maxWidth: 880 }}>
          <div className="steps">
            {stappen.map((s, i) => (
              <div className="step" key={s.title}>
                <span className="step-num">{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 26, fontSize: 15, color: 'var(--ink-2)', fontWeight: 500 }}>
            Benieuwd hoe dit er in de praktijk uitziet? Bekijk onze{' '}
            <Link href="/projecten" style={{ color: 'var(--indigo)', fontWeight: 700 }}>recente projecten</Link>{' '}
            of lees de <Link href="/reviews" style={{ color: 'var(--indigo)', fontWeight: 700 }}>reviews</Link> van
            klanten die u voorgingen.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 880 }}>
          <FaqSection faqs={faqs} title="Veelgestelde vragen over onze werkwijze" />
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <CtaBanner variant="plan" title="Stap 1 duurt twee minuten" text="Vraag de gratis dakinspectie aan en ervaar de werkwijze zelf. Wij bellen binnen 15 minuten terug om een moment te plannen dat u uitkomt." />
        </div>
      </section>
    </main>
  );
}
