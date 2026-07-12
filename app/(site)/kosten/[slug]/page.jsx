import Link from 'next/link';
import { notFound } from 'next/navigation';
import JsonLd from '../../../../components/JsonLd.jsx';
import PageHero from '../../../../components/PageHero.jsx';
import PriceCalculator from '../../../../components/PriceCalculator.jsx';
import PriceTable from '../../../../components/PriceTable.jsx';
import CtaBanner from '../../../../components/CtaBanner.jsx';
import FaqSection from '../../../../components/FaqSection.jsx';
import { ArrowUpRight } from '../../../../components/icons.jsx';
import { getKostenPage, kostenSlugs } from '../../../../src/data/kosten';
import { getService } from '../../../../src/data/services';
import { getMaterial } from '../../../../src/data/pricing';
import { site, routes } from '../../../../src/data/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return kostenSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = getKostenPage(slug);
  if (!page) return {};
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: routes.kosten(page.slug) },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      url: `${site.url}${routes.kosten(page.slug)}`,
      type: 'website',
      locale: 'nl_NL',
      siteName: site.name,
    },
  };
}

export default async function KostenDetail({ params }) {
  const { slug } = await params;
  const page = getKostenPage(slug);
  if (!page) notFound();

  const service = getService(page.serviceSlug);
  const defaultRoofType = getMaterial(page.materialIds[0])?.roofTypes[0] ?? 'hellend';

  return (
    <main>
      <PageHero
        crumbs={[{ label: 'Kosten', href: '/kosten' }, { label: page.h1.split(':')[0] }]}
        h1={page.h1}
        lead={page.intro}
      >
        <div className="hero-ctas">
          <a className="btn btn-plan btn-lg" href="#calculator">
            Bereken uw prijs in 2 minuten
            <span className="btn-orb"><ArrowUpRight size={13} /></span>
          </a>
          <Link className="btn btn-white" href="/offerte">
            Gratis dakinspectie aanvragen
            <span className="btn-orb" style={{ background: '#f1f2f4' }}><ArrowUpRight size={13} color="#17191c" /></span>
          </Link>
        </div>
      </PageHero>

      <section className="section section-alt">
        <div className="container split">
          <div className="prose">
            <div className="answer-box">
              <p>{page.directAnswer}</p>
            </div>

            <h2>Prijzen per m² in 2026</h2>
            <PriceTable materialIds={page.materialIds} caption={page.priceTableCaption} />

            <h2>Wat bepaalt de prijs?</h2>
            {page.factors.map((f) => (
              <p key={f.title}>
                <strong>{f.title}.</strong> {f.text}
              </p>
            ))}

            <h2>Echte projectprijzen</h2>
            <p>
              Drie recente, geanonimiseerde projecten uit ons werkgebied — zo ziet u wat
              het werk in de praktijk kost:
            </p>
            <div className="table-wrap">
              <table className="price-table">
                <thead>
                  <tr>
                    <th scope="col">Project</th>
                    <th scope="col">Omvang</th>
                    <th scope="col">Prijs</th>
                  </tr>
                </thead>
                <tbody>
                  {page.examples.map((ex) => (
                    <tr key={ex.label}>
                      <td>{ex.label}</td>
                      <td className="pt-note">{ex.scope}</td>
                      <td className="pt-price">{ex.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {page.sections.map((s) => (
              <div key={s.h2}>
                <h2>{s.h2}</h2>
                {s.body.map((p, i) => <p key={i}>{p}</p>)}
              </div>
            ))}

            {service && (
              <p style={{ marginTop: 26 }}>
                Meer weten over de uitvoering? Lees alles over{' '}
                <Link href={routes.service(service.slug)}>{service.name.toLowerCase()}</Link>{' '}
                of vraag direct een <Link href="/offerte">gratis dakinspectie</Link> aan.
              </p>
            )}
          </div>

          <aside className="sticky-aside">
            <PriceCalculator defaultRoofType={defaultRoofType} source={`kosten-${page.slug}`} />
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 880 }}>
          <FaqSection faqs={page.faqs} title="Veelgestelde vragen over de kosten" />
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <CtaBanner variant="plan" />
        </div>
      </section>
    </main>
  );
}
