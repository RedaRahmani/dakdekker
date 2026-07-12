import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import JsonLd from '../components/JsonLd.jsx';
import SiteFooter from '../components/SiteFooter.jsx';
import MobileActionBar from '../components/MobileActionBar.jsx';
import ScrollFx from '../components/fx/ScrollFx.jsx';
import { site } from '../src/data/site';
import { cities } from '../src/data/cities';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Dakdekker nodig? Erkend & betrouwbaar | Roofora',
    template: '%s',
  },
  description:
    'Roofora is het erkende dakdekkersbedrijf voor de hele Randstad: binnen 24 uur op locatie, vaste prijzen en ★4,9 op Google. Bel direct of bereken uw prijs.',
  openGraph: {
    type: 'website',
    locale: 'nl_NL',
    siteName: site.name,
  },
};

// Sitewide RoofingContractor-schema (blueprint §7): één organisatie-entiteit
// waar Service-, LocalBusiness- en Review-schema's naar verwijzen.
const orgSchema = {
  '@context': 'https://schema.org',
  '@type': 'RoofingContractor',
  '@id': `${site.url}/#organization`,
  name: site.name,
  legalName: site.legalName,
  url: site.url,
  telephone: site.phoneHref.replace('tel:', ''),
  email: site.email,
  slogan: site.tagline,
  priceRange: '€€',
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.street,
    postalCode: site.address.postalCode,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    addressCountry: site.address.country,
  },
  geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
  openingHours: site.openingHoursSchema,
  areaServed: cities.map((c) => ({ '@type': 'City', name: c.name })),
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: site.rating.value,
    bestRating: 5,
    reviewCount: site.rating.count,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="nl" className={jakarta.className}>
      <body>
        {/* the two heaviest hero texture maps; as="fetch" matches the fetch()
            in restoreTextureSet(), media-gated: mobile uses the 512 set.
            (React hoists these into <head>.) 404s before the first
            `npm run bake:textures` are harmless. */}
        <link rel="preload" as="fetch" crossOrigin="anonymous" media="(min-width: 900px)" href="/textures/house/v1/brick-1024-map.png" />
        <link rel="preload" as="fetch" crossOrigin="anonymous" media="(min-width: 900px)" href="/textures/house/v1/brick-1024-normalMap.png" />
        <JsonLd data={orgSchema} />
        {children}
        <SiteFooter />
        <MobileActionBar />
        <ScrollFx />
      </body>
    </html>
  );
}
