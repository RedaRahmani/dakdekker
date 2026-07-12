import PageHero from '../../../components/PageHero.jsx';
import CtaBanner from '../../../components/CtaBanner.jsx';
import { CityCard } from '../../../components/cards.jsx';
import { PinIcon } from '../../../components/icons.jsx';
import { cities } from '../../../src/data/cities';
import { site } from '../../../src/data/site';

export const metadata = {
  title: 'Werkgebied: dakdekker in de hele Randstad | Roofora',
  description:
    'Roofora werkt in Amsterdam, Rotterdam, Den Haag, Utrecht en de hele Randstad. Binnen 24 uur op locatie, geen voorrijkosten. Bekijk alle steden in ons werkgebied.',
  alternates: { canonical: '/werkgebied' },
  openGraph: {
    title: 'Werkgebied: dakdekker in de hele Randstad | Roofora',
    description:
      'Binnen 24 uur een dakdekker op locatie in de hele Randstad. Geen voorrijkosten. Bekijk alle steden in ons werkgebied.',
    url: `${site.url}/werkgebied`,
    type: 'website',
    locale: 'nl_NL',
    siteName: site.name,
  },
};

export default function WerkgebiedPage() {
  return (
    <main>
      <PageHero
        crumbs={[{ label: 'Werkgebied' }]}
        h1="Ons werkgebied: de hele Randstad, binnen 24 uur"
        lead="Roofora werkt met vaste teams vanuit Amsterdam door de hele Randstad en het Gooi. Binnen ons werkgebied rekenen wij geen voorrijkosten en staan wij binnen 24 uur op uw dak — bij spoed dezelfde dag."
      />

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <span className="badge"><span className="badge-dot" /><PinIcon size={13} /> {cities.length} steden en omgeving</span>
            <h2>Kies uw stad</h2>
            <p>
              Elke stad heeft zijn eigen woningvoorraad — en dus zijn eigen dakproblemen.
              Op de stadspagina's leest u wat wij lokaal het meest tegenkomen, met projecten
              en reviews uit uw buurt.
            </p>
          </div>
          <div className="grid grid-3">
            {cities.map((c) => <CityCard key={c.slug} city={c} />)}
          </div>
          <p style={{ marginTop: 26, fontSize: 14.5, color: 'var(--ink-2)', fontWeight: 500 }}>
            Staat uw woonplaats er niet bij? Wij werken ook in de omliggende gemeenten —
            bel <a href={site.phoneHref} style={{ color: 'var(--indigo)', fontWeight: 700 }}>{site.phone}</a> en
            we vertellen u direct of we bij u kunnen komen.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <CtaBanner variant="plan" />
        </div>
      </section>
    </main>
  );
}
