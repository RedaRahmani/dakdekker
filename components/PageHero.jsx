import Breadcrumbs from './Breadcrumbs.jsx';
import TrustStrip from './TrustStrip.jsx';

/**
 * Subpage hero: soft blauw→oranje band in de stijl van de homepage-hero,
 * met kruimelpad, H1, intro en CTA-rij. Trust strip boven de vouw (§7).
 */
export default function PageHero({ crumbs, h1, lead, children, trust = true }) {
  return (
    <div className="page-hero">
      <div className="container">
        <Breadcrumbs items={crumbs} />
        <h1>{h1}</h1>
        {lead && <p className="lead">{lead}</p>}
        {children}
        {trust && (
          <div style={{ marginTop: 30 }}>
            <TrustStrip card />
          </div>
        )}
      </div>
    </div>
  );
}
