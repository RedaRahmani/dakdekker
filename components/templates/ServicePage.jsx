import Link from 'next/link';
import JsonLd from '../JsonLd.jsx';
import PageHero from '../PageHero.jsx';
import CtaBanner from '../CtaBanner.jsx';
import FaqSection, { QaBlock } from '../FaqSection.jsx';
import ReviewsSection from '../ReviewsSection.jsx';
import { ServiceCard } from '../cards.jsx';
import { ArrowUpRight, PhoneIcon, CheckIcon, WhatsAppIcon } from '../icons.jsx';
import { site, routes } from '../../src/data/site';
import { getService, services } from '../../src/data/services';
import { getKostenPage } from '../../src/data/kosten';
import { cities } from '../../src/data/cities';
import { reviewsByService, reviews as allReviews } from '../../src/data/reviews';
import { formatEuro } from '../../src/data/pricing';

/**
 * Template voor alle dienstpagina's (blueprint §1/§2). Interne mesh per
 * §1-regel 4: kosten-pagina, 2–3 zusterdiensten, 3 dichtstbijzijnde
 * steden en projecten/reviews.
 */
export default function ServicePage({ slug }) {
  const service = getService(slug);
  if (!service) return null;

  const kosten = getKostenPage(service.kostenSlug);
  const related = service.related.map((s) => getService(s)).filter(Boolean);
  const nearbyCities = cities.slice(0, 3);
  const serviceReviews = reviewsByService(slug);
  const shownReviews = serviceReviews.length > 0 ? serviceReviews : allReviews.slice(0, 3);
  const [qa1, qa2, ...accordionFaqs] = service.faqs;
  const spoed = service.cta === 'spoed';

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    serviceType: service.primaryKeyword,
    description: service.metaDescription,
    url: `${site.url}${routes.service(service.slug)}`,
    provider: { '@id': `${site.url}/#organization` },
    areaServed: cities.map((c) => ({ '@type': 'City', name: c.name })),
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'EUR',
      lowPrice: service.price.min,
      highPrice: service.price.max,
      description: `Indicatie ${service.price.unit}`,
    },
  };

  return (
    <main>
      <JsonLd data={serviceSchema} />

      <PageHero
        crumbs={[{ label: 'Diensten', href: '/diensten' }, { label: service.name }]}
        h1={service.h1}
        lead={service.intro}
      >
        <div className="hero-ctas">
          {spoed ? (
            <>
              <a className="btn btn-spoed btn-lg" href={site.phoneHref}>
                <PhoneIcon size={16} color="#fff" />
                Bel direct — binnen 24u op locatie
              </a>
              <a className="btn btn-white" href={site.whatsapp} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon size={16} color="#23b551" />
                App een foto van de schade
              </a>
            </>
          ) : (
            <>
              <Link className="btn btn-plan btn-lg" href={`${routes.kosten(service.kostenSlug)}#calculator`}>
                Bereken uw prijs in 2 minuten
                <span className="btn-orb"><ArrowUpRight size={13} /></span>
              </Link>
              <Link className="btn btn-white" href="/offerte">
                Gratis dakinspectie aanvragen
                <span className="btn-orb" style={{ background: '#f1f2f4' }}><ArrowUpRight size={13} color="#17191c" /></span>
              </Link>
            </>
          )}
        </div>
        <p className="hero-note">{site.callbackPromise} · vrijblijvend · geen aanbetaling</p>
      </PageHero>

      <section className="section section-alt">
        <div className="container split">
          <div className="prose">
            <h2>Waarom Roofora voor {service.name.toLowerCase()}?</h2>
            <ul className="usps" style={{ margin: '18px 0 8px' }}>
              {service.usps.map((u) => (
                <li key={u}>
                  <span className="usp-check"><CheckIcon size={11} /></span>
                  {u}
                </li>
              ))}
            </ul>

            <h2>Zo werkt het</h2>
            <div className="steps">
              {service.processSteps.map((step, i) => (
                <div className="step" key={step.title}>
                  <span className="step-num">{i + 1}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 34 }}>
              <QaBlock faq={qa1} />
              <QaBlock faq={qa2} />
            </div>
          </div>

          <aside className="sticky-aside">
            <div className="panel">
              <span className="wiz-step-label">Prijsindicatie</span>
              <div className="price-pill" style={{ display: 'flex', marginTop: 12 }}>
                <b>{formatEuro(service.price.min)} – {formatEuro(service.price.max)}</b>
                <span>{service.price.unit}</span>
              </div>
              {service.price.note && (
                <p style={{ fontSize: 13.5, color: 'var(--ink-2)', fontWeight: 500, lineHeight: 1.55, margin: '4px 0 18px' }}>
                  {service.price.note}
                </p>
              )}
              {kosten && (
                <Link href={routes.kosten(kosten.slug)} style={{ display: 'block', fontSize: 14.5, fontWeight: 700, color: 'var(--indigo)', marginBottom: 20 }}>
                  Bekijk het volledige kostenoverzicht →
                </Link>
              )}
              <div style={{ display: 'grid', gap: 10 }}>
                <a className="btn btn-spoed btn-block" href={site.phoneHref}>
                  <PhoneIcon size={15} color="#fff" />
                  Bel {site.phone}
                </a>
                <Link className="btn btn-dark btn-block" href="/offerte">
                  Gratis dakinspectie
                  <span className="btn-orb"><ArrowUpRight size={13} /></span>
                </Link>
              </div>
              <p style={{ marginTop: 14, fontSize: 12.5, color: 'var(--ink-2)', fontWeight: 500, textAlign: 'center' }}>
                ★ {site.rating.value} op Google · {site.rating.count}+ beoordelingen
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <CtaBanner variant={service.cta} />
        </div>
      </section>

      <section className="section section-alt" id="faq">
        <div className="container" style={{ maxWidth: 880 }}>
          <FaqSection
            faqs={accordionFaqs}
            schemaOnlyFaqs={[qa1, qa2]}
            title={`Veelgestelde vragen over ${service.name.toLowerCase()}`}
          />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <ReviewsSection
            reviews={shownReviews}
            title={serviceReviews.length > 0 ? `Ervaringen met ${service.name.toLowerCase()}` : 'Wat klanten over ons zeggen'}
          />
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <span className="badge"><span className="badge-dot" />Gerelateerde diensten</span>
            <h2>Ook interessant voor uw dak</h2>
          </div>
          <div className="grid grid-3">
            {related.map((r) => <ServiceCard key={r.slug} service={r} />)}
          </div>
          <div className="section-foot">
            <span style={{ fontSize: 14, fontWeight: 700 }}>Direct een dakdekker in de buurt:</span>
            <div className="chip-row">
              {nearbyCities.map((c) => (
                <Link key={c.slug} className="chip-link" href={routes.city(c.slug)}>
                  {service.name} in {c.name}
                </Link>
              ))}
              <Link className="chip-link" href="/werkgebied">Heel het werkgebied →</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export function serviceMetadata(slug) {
  const service = getService(slug);
  if (!service) return {};
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: routes.service(service.slug) },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      url: `${site.url}${routes.service(service.slug)}`,
      type: 'website',
      locale: 'nl_NL',
      siteName: site.name,
    },
  };
}
