import Link from 'next/link';
import PageHero from '../../../components/PageHero.jsx';
import CtaBanner from '../../../components/CtaBanner.jsx';
import ReviewsSection from '../../../components/ReviewsSection.jsx';
import { CheckIcon, ShieldIcon, RoofIcon, BoltIcon } from '../../../components/icons.jsx';
import { reviews } from '../../../src/data/reviews';
import { site } from '../../../src/data/site';

export const metadata = {
  title: 'Over ons: erkend & betrouwbaar dakdekker | Roofora',
  description:
    'Roofora is een erkend, VCA-gecertificeerd dakdekkersbedrijf uit Amsterdam. Eigen vakmensen, vaste prijzen, digitale rapporten en ★4,9 op Google. Maak kennis.',
  alternates: { canonical: '/over-ons' },
  openGraph: {
    title: 'Over Roofora: erkend & betrouwbaar dakdekkersbedrijf',
    description:
      'Erkend, VCA-gecertificeerd dakdekkersbedrijf uit Amsterdam. Eigen vakmensen, vaste prijzen en ★4,9 op Google.',
    url: `${site.url}/over-ons`,
    type: 'website',
    locale: 'nl_NL',
    siteName: site.name,
  },
};

const waarden = [
  {
    icon: <ShieldIcon size={20} />,
    title: 'Erkend en aantoonbaar betrouwbaar',
    text: 'Onze dakdekkers zijn gediplomeerd en VCA-gecertificeerd. Elke klus wordt vastgelegd in een digitaal rapport met foto’s — u ziet wat wij zien, vóór en na het werk.',
  },
  {
    icon: <RoofIcon size={20} />,
    title: 'Vakwerk met garantie',
    text: 'Wij werken uitsluitend met eigen mensen en A-merkmaterialen. Op elke reparatie en elk nieuw dak krijgt u garantie, zwart-op-wit in het opleverrapport.',
  },
  {
    icon: <BoltIcon size={20} />,
    title: 'Modern waar het u helpt',
    text: 'Digitale lekdetectie, een 3D-dakvisualisatie vooraf en een prijscalculator die gewoon online staat. Techniek is bij ons geen gimmick, maar de reden dat u sneller en eerlijker geholpen wordt.',
  },
  {
    icon: <CheckIcon size={17} />,
    title: 'Eerlijk over prijs én noodzaak',
    text: 'Geen aanbetaling, geen stelposten en geen werk aanpraten dat niet nodig is. Kan een reparatie volstaan waar een ander een nieuw dak verkoopt? Dan hoort u dat van ons.',
  },
];

export default function OverOnsPage() {
  return (
    <main>
      <PageHero
        crumbs={[{ label: 'Over ons' }]}
        h1="Het dakdekkersbedrijf dat alles gewoon laat zien"
        lead="Roofora is opgericht met één overtuiging: een betrouwbare dakdekker herken je niet aan mooie beloften, maar aan transparantie. Daarom publiceren wij onze prijzen, documenteren wij elke klus met foto's en laten wij onze klanten het verhaal vertellen — 240+ keer, met een 4,9 op Google."
      />

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <span className="badge"><span className="badge-dot" />Waar wij voor staan</span>
            <h2>Waarom klanten voor Roofora kiezen</h2>
          </div>
          <div className="grid grid-2">
            {waarden.map((w) => (
              <div className="card" key={w.title}>
                <span className="card-ico">{w.icon}</span>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div className="prose">
            <h2>Ons verhaal</h2>
            <p>
              Roofora is gestart in Amsterdam door dakdekkers die zich stoorden aan hoe de
              branche werkt: vage offertes, aanbetalingen, en klanten die pas bij de factuur
              ontdekken wat er eigenlijk op hun dak is gebeurd. Dat kan beter, vonden wij —
              met vakmanschap als basis en techniek als bewijs.
            </p>
            <p>
              Vandaag werken onze teams door de hele Randstad, van grachtenpand tot
              nieuwbouwwijk. Wat niet veranderd is: elke klus begint met een gratis
              inspectie, elke prijs is vast, en elke oplevering eindigt met een digitaal
              rapport dat u gewoon kunt teruglezen. Zo bouw je vertrouwen — dak voor dak.
            </p>
            <h2>Gediplomeerd, verzekerd en aanspreekbaar</h2>
            <p>
              Wij zijn ingeschreven bij de KvK ({site.kvk}), VCA-gecertificeerd en volledig
              verzekerd voor bedrijfsaansprakelijkheid. Ons kantoor zit aan de{' '}
              {site.address.street} in {site.address.city} — u bent welkom, en u krijgt
              altijd dezelfde mensen aan de lijn. Bekijk ook{' '}
              <Link href="/werkwijze">hoe wij werken</Link> of{' '}
              <Link href="/reviews">wat klanten zeggen</Link>.
            </p>
          </div>
          <aside className="sticky-aside">
            <div className="panel">
              <span className="wiz-step-label">Roofora in cijfers</span>
              <div style={{ display: 'grid', gap: 16, marginTop: 16 }}>
                {[
                  ['★ 4,9', `op Google, ${site.rating.count}+ beoordelingen`],
                  ['24 uur', 'maximale wachttijd tot wij op uw dak staan'],
                  ['15 min', 'terugbeltijd na elke aanvraag (werkdagen)'],
                  ['0 euro', 'aanbetaling — u betaalt na oplevering'],
                ].map(([big, small]) => (
                  <div key={big}>
                    <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--indigo)' }}>{big}</div>
                    <div style={{ fontSize: 13.5, color: 'var(--ink-2)', fontWeight: 500 }}>{small}</div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <ReviewsSection reviews={reviews} limit={3} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <CtaBanner variant="plan" title="Kennismaken boven een offerte?" text="Vraag een gratis dakinspectie aan. U leert ons kennen, wij leren uw dak kennen — en u ontvangt een digitaal rapport waar u ook zonder ons iets aan heeft." />
        </div>
      </section>
    </main>
  );
}
