import PageHero from '../../../components/PageHero.jsx';
import CtaBanner from '../../../components/CtaBanner.jsx';
import { ServiceCard } from '../../../components/cards.jsx';
import { services, serviceCategories } from '../../../src/data/services';
import { site } from '../../../src/data/site';

export const metadata = {
  title: 'Dakdekker diensten: van lekkage tot nieuw dak | Roofora',
  description:
    'Alle dakwerkzaamheden onder één dak: daklekkage, dakreparatie, dakpannen, bitumen, EPDM, isolatie en dakgoten. Vaste prijzen, garantie en 24/7 spoedservice.',
  alternates: { canonical: '/diensten' },
  openGraph: {
    title: 'Dakdekker diensten: van lekkage tot nieuw dak | Roofora',
    description:
      'Alle dakwerkzaamheden onder één dak: van spoedreparatie tot compleet nieuw dak. Vaste prijzen, garantie en 24/7 spoedservice.',
    url: `${site.url}/diensten`,
    type: 'website',
    locale: 'nl_NL',
    siteName: site.name,
  },
};

const order = ['spoed', 'renovatie', 'materialen', 'isolatie', 'detail'];

export default function DienstenPage() {
  const grouped = order
    .map((cat) => ({
      cat,
      ...serviceCategories[cat],
      items: services.filter((s) => s.category === cat),
    }))
    .filter((g) => g.items.length > 0);

  return (
    <main>
      <PageHero
        crumbs={[{ label: 'Diensten' }]}
        h1="Alle dakdiensten onder één dak"
        lead="Van een acute lekkage tot een compleet nieuw dak met isolatie: Roofora voert alle dakwerkzaamheden uit met eigen, erkende dakdekkers. Altijd met een vaste prijs vooraf, garantie op het werk en één aanspreekpunt."
      />

      {grouped.map((group, i) => (
        <section className={`section${i % 2 === 0 ? ' section-alt' : ''}`} key={group.cat}>
          <div className="container">
            <div className="section-head">
              <span className="badge"><span className="badge-dot" />{group.label}</span>
              <h2>{group.description}</h2>
            </div>
            <div className="grid grid-3">
              {group.items.map((s) => <ServiceCard key={s.slug} service={s} />)}
            </div>
          </div>
        </section>
      ))}

      <section className="section">
        <div className="container">
          <CtaBanner variant="spoed" title="Twijfelt u wat uw dak nodig heeft?" text="Vraag een gratis dakinspectie aan. Onze dakdekker bekijkt het dak, legt alles vast in een digitaal fotorapport en adviseert eerlijk: repareren als het kan, vervangen als het moet." />
        </div>
      </section>
    </main>
  );
}
