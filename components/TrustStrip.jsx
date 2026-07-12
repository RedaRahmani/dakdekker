import { Star, ShieldIcon, EuroIcon, CheckIcon } from './icons.jsx';
import { site } from '../src/data/site';

const icons = {
  star: <Star size={14} />,
  shield: <ShieldIcon size={16} />,
  euro: <EuroIcon size={16} />,
  check: <CheckIcon size={14} />,
};

/**
 * ★4,9 Google · Erkend & VCA · Geen aanbetaling · Gratis dakinspectie —
 * above the fold on every money page (blueprint §7).
 */
export default function TrustStrip({ card = false, compact = false }) {
  return (
    <div className={`trust-strip${card ? ' trust-strip-card' : ''}`}>
      {site.trustPoints.map((t) => (
        <span className="trust-item" key={t.label}>
          <span className="trust-ico">{icons[t.icon]}</span>
          <span>
            {t.label}
            {!compact && <small>{t.detail}</small>}
          </span>
        </span>
      ))}
    </div>
  );
}
