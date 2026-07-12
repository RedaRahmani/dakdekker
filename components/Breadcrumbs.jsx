import Link from 'next/link';
import JsonLd from './JsonLd.jsx';
import { site } from '../src/data/site';

/**
 * Visible breadcrumb trail + BreadcrumbList JSON-LD (blueprint §7).
 * items: [{ label, href }] — the last item is the current page (no href needed).
 */
export default function Breadcrumbs({ items }) {
  const trail = [{ label: 'Home', href: '/' }, ...items];
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.label,
      ...(item.href ? { item: `${site.url}${item.href === '/' ? '' : item.href}` } : {}),
    })),
  };

  return (
    <nav className="crumbs" aria-label="Kruimelpad">
      <JsonLd data={schema} />
      {trail.map((item, i) => {
        const last = i === trail.length - 1;
        return (
          <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
            {i > 0 && <span className="sep">›</span>}
            {last || !item.href ? (
              <span className="here">{item.label}</span>
            ) : (
              <Link href={item.href}>{item.label}</Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
