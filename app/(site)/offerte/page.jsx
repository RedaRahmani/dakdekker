import PageHero from '../../../components/PageHero.jsx';
import QuoteWizard from '../../../components/QuoteWizard.jsx';
import { CheckIcon } from '../../../components/icons.jsx';
import { site } from '../../../src/data/site';

export const metadata = {
  title: 'Gratis dakinspectie & offerte aanvragen | Roofora',
  description:
    'Vraag in 2 minuten een gratis dakinspectie met vaste prijsopgave aan. Wij bellen binnen 15 minuten terug — vrijblijvend, zonder aanbetaling.',
  alternates: { canonical: '/offerte' },
  openGraph: {
    title: 'Gratis dakinspectie & offerte aanvragen | Roofora',
    description:
      'In 2 minuten een gratis dakinspectie met vaste prijsopgave aanvragen. Wij bellen binnen 15 minuten terug.',
    url: `${site.url}/offerte`,
    type: 'website',
    locale: 'nl_NL',
    siteName: site.name,
  },
};

const zekerheden = [
  'Gratis inspectie met digitaal fotorapport',
  'Vaste totaalprijs — geen stelposten',
  'Geen aanbetaling, betalen na oplevering',
  'Wij bellen binnen 15 minuten terug (werkdagen)',
];

export default function OffertePage() {
  return (
    <main>
      <PageHero
        crumbs={[{ label: 'Offerte aanvragen' }]}
        h1="Gratis dakinspectie aanvragen in 2 minuten"
        lead="Vertel ons in vijf korte stappen wat er speelt. Een dakdekker belt u binnen 15 minuten terug om de gratis inspectie in te plannen — daarna ontvangt u een vaste prijs."
        trust={false}
      />

      <section className="section section-alt">
        <div className="container split">
          <div>
            <QuoteWizard source="offerte-pagina" />
          </div>
          <aside>
            <div className="panel">
              <span className="wiz-step-label">Uw zekerheden</span>
              <ul className="usps" style={{ marginTop: 16 }}>
                {zekerheden.map((z) => (
                  <li key={z}>
                    <span className="usp-check"><CheckIcon size={11} /></span>
                    {z}
                  </li>
                ))}
              </ul>
              <p style={{ marginTop: 18, fontSize: 13.5, color: 'var(--ink-2)', fontWeight: 500, lineHeight: 1.6 }}>
                Liever direct iemand spreken? Bel{' '}
                <a href={site.phoneHref} style={{ color: 'var(--indigo)', fontWeight: 700 }}>{site.phone}</a>{' '}
                — bij spoed zijn wij 24/7 bereikbaar.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
