import JsonLd from '../../../components/JsonLd.jsx';
import PageHero from '../../../components/PageHero.jsx';
import CtaBanner from '../../../components/CtaBanner.jsx';
import { ReviewCard } from '../../../components/cards.jsx';
import { Star } from '../../../components/icons.jsx';
import { reviews } from '../../../src/data/reviews';
import { site } from '../../../src/data/site';

export const metadata = {
  title: 'Reviews: ★4,9 van 240+ klanten | Roofora',
  description:
    'Lees wat klanten in Amsterdam, Utrecht, Rotterdam en de rest van de Randstad over Roofora zeggen. ★4,9 op Google uit 240+ beoordelingen — allemaal echt werk.',
  alternates: { canonical: '/reviews' },
  openGraph: {
    title: 'Reviews: ★4,9 van 240+ klanten | Roofora',
    description:
      'Wat klanten in de hele Randstad over Roofora zeggen: ★4,9 op Google uit 240+ beoordelingen.',
    url: `${site.url}/reviews`,
    type: 'website',
    locale: 'nl_NL',
    siteName: site.name,
  },
};

export default function ReviewsPage() {
  const ratingSchema = {
    '@context': 'https://schema.org',
    '@type': 'RoofingContractor',
    '@id': `${site.url}/#organization`,
    name: site.name,
    url: site.url,
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: site.rating.value,
      bestRating: 5,
      reviewCount: site.rating.count,
    },
    review: reviews.map((r) => ({
      '@type': 'Review',
      author: { '@type': 'Person', name: r.name },
      datePublished: r.date,
      reviewBody: r.text,
      reviewRating: { '@type': 'Rating', ratingValue: r.rating, bestRating: 5 },
    })),
  };

  return (
    <main>
      <JsonLd data={ratingSchema} />
      <PageHero
        crumbs={[{ label: 'Reviews' }]}
        h1={`★ ${String(site.rating.value).replace('.', ',')} uit ${site.rating.count}+ beoordelingen`}
        lead="Elke klus eindigt bij ons met de vraag om een eerlijke Google-review — ook als er iets beter kon. Hieronder leest u recente ervaringen uit heel ons werkgebied, van spoedlekkage tot compleet nieuw dak."
      >
        <div className="hero-ctas">
          <a
            className="btn btn-white"
            href="https://www.google.com/maps/search/roofora"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Star size={14} />
            Bekijk alle reviews op Google
          </a>
        </div>
      </PageHero>

      <section className="section section-alt">
        <div className="container">
          <div className="grid grid-3">
            {reviews.map((r) => <ReviewCard key={r.id} review={r} />)}
          </div>
          <p style={{ marginTop: 26, fontSize: 14, color: 'var(--ink-2)', fontWeight: 500 }}>
            Reviews worden verzameld via Google en Trustoo en ongefilterd getoond;
            alleen persoonsgegevens worden waar nodig ingekort.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <CtaBanner variant="plan" title="De volgende review kan van u zijn" text="Vraag een gratis dakinspectie aan en ontdek waarom klanten ons gemiddeld een 4,9 geven. Vrijblijvend, zonder aanbetaling." />
        </div>
      </section>
    </main>
  );
}
