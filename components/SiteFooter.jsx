import Link from 'next/link';
import { RooforaLogo, PhoneIcon, WhatsAppIcon } from './icons.jsx';
import { services } from '../src/data/services';
import { cities } from '../src/data/cities';
import { kostenPages } from '../src/data/kosten';
import { site, routes } from '../src/data/site';

const bedrijfLinks = [
  { label: 'Over ons', href: '/over-ons' },
  { label: 'Onze werkwijze', href: '/werkwijze' },
  { label: 'Projecten', href: '/projecten' },
  { label: 'Reviews', href: '/reviews' },
  { label: 'Offerte aanvragen', href: '/offerte' },
  { label: 'Contact', href: '/contact' },
];

export default function SiteFooter() {
  return (
    <footer className="footer roofline">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <RooforaLogo />
            <p>
              Erkend dakdekkersbedrijf voor de hele Randstad. Van spoedreparatie
              tot compleet nieuw dak — met vaste prijzen en garantie.
            </p>
            <div className="footer-contact">
              <a href={site.phoneHref}><PhoneIcon size={15} color="#fff" /> {site.phone}</a>
              <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon size={15} /> WhatsApp
              </a>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </div>
            <div className="footer-cert">
              <span>VCA-gecertificeerd</span>
              <span>Erkend dakdekker</span>
              <span>★ {site.rating.value} Google</span>
            </div>
          </div>

          <div className="footer-col">
            <h4>Diensten</h4>
            <ul>
              {services.map((s) => (
                <li key={s.slug}><Link href={routes.service(s.slug)}>{s.name}</Link></li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Kosten</h4>
            <ul>
              {kostenPages.map((k) => (
                <li key={k.slug}><Link href={routes.kosten(k.slug)}>{k.h1.split(':')[0]}</Link></li>
              ))}
              <li><Link href="/kosten">Alle prijzen →</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Werkgebied</h4>
            <ul>
              {cities.map((c) => (
                <li key={c.slug}><Link href={routes.city(c.slug)}>Dakdekker {c.name}</Link></li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Bedrijf</h4>
            <ul>
              {bedrijfLinks.map((l) => (
                <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {site.legalName} · {site.address.street},{' '}
            {site.address.postalCode} {site.address.city} · KvK {site.kvk}
          </span>
          <span>{site.openingHours}</span>
        </div>
      </div>
    </footer>
  );
}
