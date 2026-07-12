import Link from 'next/link';
import PageHero from '../../../components/PageHero.jsx';
import PriceCalculator from '../../../components/PriceCalculator.jsx';
import PriceTable from '../../../components/PriceTable.jsx';
import CtaBanner from '../../../components/CtaBanner.jsx';
import { ArrowUpRight } from '../../../components/icons.jsx';
import { kostenPages } from '../../../src/data/kosten';
import { site, routes } from '../../../src/data/site';

export const metadata = {
  title: 'Kosten dakdekker 2026: alle prijzen per m² | Roofora',
  description:
    'Wat kost dakwerk in 2026? Transparante prijzen per m² voor dakpannen, plat dak, isolatie en dakgoten — plus een calculator die uw prijs in 2 minuten berekent.',
  alternates: { canonical: '/kosten' },
  openGraph: {
    title: 'Kosten dakdekker 2026: alle prijzen per m² | Roofora',
    description:
      'Transparante prijzen per m² voor al het dakwerk, plus een calculator die uw prijs in 2 minuten berekent.',
    url: `${site.url}/kosten`,
    type: 'website',
    locale: 'nl_NL',
    siteName: site.name,
  },
};

export default function KostenHub() {
  return (
    <main>
      <PageHero
        crumbs={[{ label: 'Kosten' }]}
        h1="Wat kost dakwerk in 2026? Eerlijke prijzen, vooraf"
        lead="De meeste dakdekkers houden hun prijzen verborgen tot de offerte. Wij publiceren ze gewoon: actuele prijzen per m² voor elk type dakwerk, gebaseerd op de klussen die wij zelf uitvoeren. Zo weet u waar u aan toe bent vóórdat u belt."
      />

      <section className="section section-alt">
        <div className="container split">
          <div>
            <div className="section-head" style={{ marginBottom: 22 }}>
              <span className="badge"><span className="badge-dot" />Kostenoverzichten</span>
              <h2>Kies uw klus voor het volledige prijsoverzicht</h2>
              <p>
                Per onderwerp vindt u prijstabellen per m², de factoren die de prijs
                bepalen, echte projectprijzen en veelgestelde vragen.
              </p>
            </div>
            <div className="grid" style={{ gap: 12 }}>
              {kostenPages.map((k) => (
                <Link className="card" key={k.slug} href={routes.kosten(k.slug)} style={{ padding: '18px 22px' }}>
                  <span className="card-arrow"><ArrowUpRight color="#4d5359" size={13} /></span>
                  <h3 style={{ fontSize: 17, paddingRight: 40 }}>{k.h1}</h3>
                  <p style={{ marginTop: 5, fontSize: 14 }}>{k.metaDescription.split('?')[0]}?</p>
                </Link>
              ))}
            </div>
          </div>

          <aside className="sticky-aside">
            <PriceCalculator source="kosten-hub" />
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 980 }}>
          <div className="section-head">
            <span className="badge"><span className="badge-dot" />Prijzen in één oogopslag</span>
            <h2>De belangrijkste dakprijzen van 2026</h2>
            <p>
              Indicatieve bandbreedtes inclusief btw en arbeid. De exacte prijs hangt af
              van bereikbaarheid, detailwerk en de staat van de ondergrond — na een gratis
              inspectie ontvangt u altijd een vaste totaalprijs.
            </p>
          </div>
          <PriceTable
            materialIds={['dakpannen-beton', 'dakpannen-keramisch', 'bitumen', 'epdm', 'isolatie-binnen', 'dakgoot-zink', 'dak-vervangen-hellend', 'dak-vervangen-plat']}
            caption="Prijspeil 2026, inclusief btw. Bij woningen ouder dan twee jaar geldt 9% btw op arbeid."
          />
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <CtaBanner
            variant="plan"
            title="Liever een prijs voor úw specifieke dak?"
            text="Vraag een gratis dakinspectie aan. Wij meten het dak in, beoordelen de staat en u ontvangt dezelfde week een vaste totaalprijs — geen stelposten, geen verrassingen."
          />
        </div>
      </section>
    </main>
  );
}
