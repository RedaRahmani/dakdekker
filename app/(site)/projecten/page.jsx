import PageHero from '../../../components/PageHero.jsx';
import CtaBanner from '../../../components/CtaBanner.jsx';
import { ProjectCard } from '../../../components/cards.jsx';
import { projects } from '../../../src/data/projects';
import { site } from '../../../src/data/site';

export const metadata = {
  title: 'Projecten: recent dakwerk met foto’s | Roofora',
  description:
    'Bekijk recente dakprojecten van Roofora: adres, materialen, doorlooptijd en de review van de bewoner. Echt werk, echte daken — geen stockfoto’s.',
  alternates: { canonical: '/projecten' },
  openGraph: {
    title: 'Projecten: recent dakwerk met foto’s | Roofora',
    description:
      'Recente dakprojecten met adres, materialen, doorlooptijd en de review van de bewoner.',
    url: `${site.url}/projecten`,
    type: 'website',
    locale: 'nl_NL',
    siteName: site.name,
  },
};

export default function ProjectenPage() {
  return (
    <main>
      <PageHero
        crumbs={[{ label: 'Projecten' }]}
        h1="Ons werk: echte daken, echte adressen"
        lead="Elk project dat wij opleveren krijgt een eigen pagina: met de straat, de gebruikte materialen, de doorlooptijd en de review van de bewoner. Zo ziet u precies wat u van ons kunt verwachten — geen stockfoto's, maar werk uit uw eigen buurt."
      />

      <section className="section section-alt">
        <div className="container">
          <div className="grid grid-3">
            {projects.map((p) => <ProjectCard key={p.slug} project={p} />)}
          </div>
          <p style={{ marginTop: 26, fontSize: 14.5, color: 'var(--ink-2)', fontWeight: 500 }}>
            Dit overzicht groeit wekelijks: elke opgeleverde klus wordt — met toestemming
            van de bewoner — als project gepubliceerd.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <CtaBanner
            variant="plan"
            title="Uw dak als volgend project?"
            text="Vraag een gratis dakinspectie aan en ontvang binnen een week een vaste prijs. Na oplevering weet uw buurt precies wie het gedaan heeft."
          />
        </div>
      </section>
    </main>
  );
}
