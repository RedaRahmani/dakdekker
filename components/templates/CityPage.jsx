import Link from 'next/link';
import JsonLd from '../JsonLd.jsx';
import Breadcrumbs from '../Breadcrumbs.jsx';
import TrustStrip from '../TrustStrip.jsx';
import QuoteWizard from '../QuoteWizard.jsx';
import { QaBlock } from '../FaqSection.jsx';
import ReviewsSection from '../ReviewsSection.jsx';
import { ServiceCard, ProjectCard } from '../cards.jsx';
import { PhoneIcon, WhatsAppIcon, PinIcon } from '../icons.jsx';
import { site, routes } from '../../src/data/site';
import { getCity } from '../../src/data/cities';
import { services } from '../../src/data/services';
import { reviewsByCity } from '../../src/data/reviews';
import { projectsByCity } from '../../src/data/projects';

/**
 * Stadspagina-template — elk element uit blueprint §3 is verplicht:
 * H1 met 24u-belofte + telefoon, 150 woorden lokale copy, lokale
 * projecten, lokale reviews, dienstengrid, FAQ-blok (AI Overview bait),
 * kaart + schema, offerteformulier met stad vooringevuld.
 */
export default function CityPage({ slug }) {
  const city = getCity(slug);
  if (!city) return null;

  const cityProjects = projectsByCity(city.slug);
  const cityReviews = reviewsByCity(city.name);
  const nearby = city.nearby.map((s) => getCity(s)).filter(Boolean);
  const gridServices = services.slice(0, 6);

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'RoofingContractor',
    name: `${site.name} — Dakdekker ${city.name}`,
    url: `${site.url}${routes.city(city.slug)}`,
    parentOrganization: { '@id': `${site.url}/#organization` },
    telephone: city.phoneHref.replace('tel:', ''),
    image: `${site.url}/opengraph-image.png`,
    priceRange: '€€',
    areaServed: { '@type': 'City', name: city.name },
    geo: { '@type': 'GeoCoordinates', latitude: city.coordinates.lat, longitude: city.coordinates.lng },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: site.rating.value,
      reviewCount: site.rating.count,
    },
    makesOffer: gridServices.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.name, url: `${site.url}${routes.service(s.slug)}` },
    })),
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: city.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <main>
      <JsonLd data={localBusinessSchema} />
      <JsonLd data={faqSchema} />

      <div className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Werkgebied', href: '/werkgebied' }, { label: `Dakdekker ${city.name}` }]} />
          <h1>Dakdekker {city.name} — binnen 24 uur op locatie</h1>
          <p className="lead">
            Daklekkage, dakreparatie of een compleet nieuw dak in {city.name}?
            Roofora staat binnen 24 uur op uw dak — bel{' '}
            <a href={city.phoneHref} style={{ color: 'var(--ink)', fontWeight: 700 }}>{city.phone}</a>{' '}
            of vraag direct een gratis dakinspectie aan.
          </p>
          <div className="hero-ctas">
            <a className="btn btn-spoed btn-lg" href={city.phoneHref}>
              <PhoneIcon size={16} color="#fff" />
              Bel direct — {city.phone}
            </a>
            <a className="btn btn-white" href={site.whatsapp} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={16} color="#23b551" />
              WhatsApp ons
            </a>
          </div>
          <p className="hero-note">{site.callbackPromise} · spoed 24/7 · geen voorrijkosten in {city.name}</p>
          <div style={{ marginTop: 30 }}>
            <TrustStrip card />
          </div>
        </div>
      </div>

      <section className="section section-alt">
        <div className="container split">
          <div className="prose">
            <h2>Uw dakdekker in {city.name}</h2>
            <p>{city.intro}</p>

            <div style={{ marginTop: 34 }}>
              {city.faqs.map((f) => <QaBlock key={f.q} faq={f} />)}
            </div>
          </div>

          <aside className="sticky-aside">
            <QuoteWizard prefillCity={city.name} source={`dakdekker-${city.slug}`} />
          </aside>
        </div>
      </section>

      {cityProjects.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-head">
              <span className="badge"><span className="badge-dot" />Recent werk in {city.name}</span>
              <h2>Projecten die wij in {city.name} uitvoerden</h2>
              <p>Echte adressen, echte daken — bekijk het werk dat onze dakdekkers in uw buurt opleverden.</p>
            </div>
            <div className={`grid grid-${Math.min(cityProjects.length, 3)}`}>
              {cityProjects.map((p) => <ProjectCard key={p.slug} project={p} />)}
            </div>
          </div>
        </section>
      )}

      {cityReviews.length > 0 && (
        <section className="section" style={cityProjects.length > 0 ? { paddingTop: 0 } : undefined}>
          <div className="container">
            <ReviewsSection
              reviews={cityReviews}
              title={`Reviews uit ${city.name}`}
              intro={`Beoordelingen van klanten in ${city.name} en directe omgeving.`}
            />
          </div>
        </section>
      )}

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <span className="badge"><span className="badge-dot" />Diensten in {city.name}</span>
            <h2>Alle dakwerkzaamheden in {city.name}</h2>
            <p>Van spoedreparatie tot compleet nieuw dak — één aanspreekpunt, vaste prijzen en garantie.</p>
          </div>
          <div className="grid grid-3">
            {gridServices.map((s) => <ServiceCard key={s.slug} service={s} />)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <div className="section-head" style={{ marginBottom: 20 }}>
              <h2>Werkgebied rond {city.name}</h2>
              <p>
                Wij werken in heel {city.name} en de omliggende gemeenten in {city.region}.
                Geen voorrijkosten binnen ons werkgebied.
              </p>
            </div>
            {/* Kaart-placeholder: vervang door Google Maps embed zodra het
                Google Business Profile per vestiging live is (§6) */}
            <div className="map-placeholder" role="img" aria-label={`Kaart van het werkgebied rond ${city.name}`}>
              <span><PinIcon size={13} /> Dakdekker {city.name} + 20 km</span>
            </div>
          </div>
          <div>
            <div className="section-head" style={{ marginBottom: 20 }}>
              <h2>Ook actief in de buurt</h2>
              <p>Woont u net buiten {city.name}? Ook dan helpen wij u snel verder.</p>
            </div>
            <div className="chip-row">
              {nearby.map((n) => (
                <Link key={n.slug} className="chip-link" href={routes.city(n.slug)}>
                  Dakdekker {n.name}
                </Link>
              ))}
              <Link className="chip-link" href="/werkgebied">Bekijk het hele werkgebied →</Link>
            </div>
            <div style={{ marginTop: 26 }}>
              <div className="panel" style={{ padding: 22 }}>
                <b style={{ fontSize: 15.5 }}>Liever direct iemand spreken?</b>
                <p style={{ fontSize: 14, color: 'var(--ink-2)', fontWeight: 500, margin: '6px 0 14px' }}>
                  Onze dakdekkers kennen {city.name} goed en denken direct met u mee.
                </p>
                <a className="btn btn-spoed btn-block" href={city.phoneHref}>
                  <PhoneIcon size={15} color="#fff" />
                  Bel {city.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export function cityMetadata(slug) {
  const city = getCity(slug);
  if (!city) return {};
  const title = `Dakdekker ${city.name} — binnen 24u op locatie | Roofora`;
  const description = `Dakdekker in ${city.name} nodig? Roofora staat binnen 24 uur op uw dak: lekkage, reparatie, dakpannen of plat dak. ★4,9 op Google. Bel ${city.phone}.`;
  return {
    title,
    description,
    alternates: { canonical: routes.city(city.slug) },
    openGraph: {
      title,
      description,
      url: `${site.url}${routes.city(city.slug)}`,
      type: 'website',
      locale: 'nl_NL',
      siteName: site.name,
    },
  };
}
