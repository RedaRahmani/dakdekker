import { notFound } from 'next/navigation';
import ServicePage, { serviceMetadata } from '../../../components/templates/ServicePage.jsx';
import CityPage, { cityMetadata } from '../../../components/templates/CityPage.jsx';
import { serviceSlugs, getService } from '../../../src/data/services';
import { citySlugs, getCity } from '../../../src/data/cities';

/**
 * Root-level dynamic segment: URL = keyword (blueprint §1, regel 2).
 * /daklekkage → dienst, /dakdekker-amsterdam → stad. Alleen slugs uit de
 * datalaag worden gebouwd (dynamicParams=false → rest is 404).
 */

const CITY_PREFIX = 'dakdekker-';

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...serviceSlugs.map((slug) => ({ slug })),
    ...citySlugs.map((slug) => ({ slug: `${CITY_PREFIX}${slug}` })),
  ];
}

function resolve(slug) {
  if (slug.startsWith(CITY_PREFIX)) {
    const city = getCity(slug.slice(CITY_PREFIX.length));
    if (city) return { type: 'city', city };
  }
  const service = getService(slug);
  if (service) return { type: 'service', service };
  return null;
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const hit = resolve(slug);
  if (!hit) return {};
  return hit.type === 'city' ? cityMetadata(hit.city.slug) : serviceMetadata(hit.service.slug);
}

export default async function Page({ params }) {
  const { slug } = await params;
  const hit = resolve(slug);
  if (!hit) notFound();
  return hit.type === 'city'
    ? <CityPage slug={hit.city.slug} />
    : <ServicePage slug={hit.service.slug} />;
}
