import Link from 'next/link';
import { ArrowUpRight, PhoneIcon } from './icons.jsx';
import { site } from '../src/data/site';

/**
 * Conversie-banner. variant="spoed" (rood, bel-intentie) of
 * variant="plan" (blauw, bereken-intentie) — blueprint §7 dual path.
 */
export default function CtaBanner({ variant = 'plan', title, text }) {
  if (variant === 'spoed') {
    return (
      <div className="cta-banner cta-spoed">
        <div>
          <h2>{title ?? 'Spoed? Wij zijn er binnen 24 uur.'}</h2>
          <p>{text ?? 'Acute lekkage of stormschade wacht niet. Bel direct — onze spoeddienst is dag en nacht bereikbaar en maakt uw dak dezelfde dag waterdicht.'}</p>
        </div>
        <div className="cta-banner-actions">
          <a className="btn btn-white btn-lg" href={site.phoneHref}>
            <PhoneIcon size={16} />
            Bel {site.phone}
          </a>
          <a className="btn btn-dark" href={site.whatsapp} target="_blank" rel="noopener noreferrer">
            App een foto van de schade
            <span className="btn-orb"><ArrowUpRight size={13} /></span>
          </a>
        </div>
      </div>
    );
  }
  return (
    <div className="cta-banner cta-plan">
      <div>
        <h2>{title ?? 'Weten waar u aan toe bent?'}</h2>
        <p>{text ?? 'Bereken in 2 minuten een eerlijke prijsindicatie voor uw dak — zonder verplichtingen. Of plan direct een gratis dakinspectie met digitaal rapport.'}</p>
      </div>
      <div className="cta-banner-actions">
        <Link className="btn btn-white btn-lg" href="/kosten#calculator">
          Bereken uw prijs in 2 minuten
          <span className="btn-orb"><ArrowUpRight size={13} /></span>
        </Link>
        <Link className="btn btn-dark" href="/offerte">
          Gratis dakinspectie
          <span className="btn-orb"><ArrowUpRight size={13} /></span>
        </Link>
      </div>
    </div>
  );
}
