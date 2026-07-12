import type { MetadataRoute } from 'next';
import { site, routes } from '../src/data/site';
import { serviceSlugs } from '../src/data/services';
import { citySlugs } from '../src/data/cities';
import { kostenSlugs } from '../src/data/kosten';
import { projectSlugs } from '../src/data/projects';

/** Sitemap gegenereerd uit de datalaag — nieuwe pagina's in de data
    verschijnen hier automatisch. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entry = (
    path: string,
    priority: number,
    changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] = 'monthly'
  ) => ({
    url: `${site.url}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  });

  return [
    entry('/', 1, 'weekly'),
    entry('/diensten', 0.9, 'weekly'),
    entry('/kosten', 0.9, 'weekly'),
    entry('/werkgebied', 0.8),
    entry('/projecten', 0.7, 'weekly'),
    entry('/over-ons', 0.5),
    entry('/werkwijze', 0.5),
    entry('/reviews', 0.6, 'weekly'),
    entry('/contact', 0.5),
    entry('/offerte', 0.8),
    ...serviceSlugs.map((s) => entry(routes.service(s), 0.9, 'weekly')),
    ...kostenSlugs.map((s) => entry(routes.kosten(s), 0.9, 'weekly')),
    ...citySlugs.map((s) => entry(routes.city(s), 0.8)),
    ...projectSlugs.map((s) => entry(routes.project(s), 0.5)),
  ];
}
