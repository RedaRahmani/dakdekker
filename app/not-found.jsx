import Link from 'next/link';
import SiteHeader from '../components/SiteHeader.jsx';
import { ArrowUpRight, PhoneIcon } from '../components/icons.jsx';
import { site } from '../src/data/site';

export const metadata = {
  title: 'Pagina niet gevonden | Roofora',
};

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="page-hero" style={{ minHeight: '55vh' }}>
        <div className="container" style={{ paddingTop: 40 }}>
          <span className="badge badge-light"><span className="badge-dot" />404</span>
          <h1>Deze pagina bestaat niet (meer)</h1>
          <p className="lead">
            Het adres klopt niet of de pagina is verplaatst. Geen zorgen — via
            onderstaande knoppen bent u zo weer op weg.
          </p>
          <div className="hero-ctas">
            <Link className="btn btn-dark" href="/">
              Naar de homepage
              <span className="btn-orb"><ArrowUpRight size={13} /></span>
            </Link>
            <Link className="btn btn-white" href="/diensten">
              Bekijk onze diensten
            </Link>
            <a className="btn btn-spoed" href={site.phoneHref}>
              <PhoneIcon size={15} color="#fff" />
              Bel {site.phone}
            </a>
          </div>
        </div>
      </main>
    </>
  );
}
