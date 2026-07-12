import Link from 'next/link';
import { ReviewCard } from './cards.jsx';
import { Star, ArrowUpRight } from './icons.jsx';
import { site } from '../src/data/site';

/** Reviews-grid met Google-koppeling. Filter vooraf (stad/dienst) en geef door. */
export default function ReviewsSection({ reviews, title = 'Wat klanten over ons zeggen', intro, limit = 3, showAllLink = true }) {
  const shown = reviews.slice(0, limit);
  if (shown.length === 0) return null;
  return (
    <div>
      <div className="section-head section-head-center">
        <span className="badge">
          <span className="badge-dot" />
          <Star size={13} /> {site.rating.value} op Google · {site.rating.count}+ reviews
        </span>
        <h2>{title}</h2>
        {intro && <p>{intro}</p>}
      </div>
      <div className={`grid grid-${Math.min(shown.length, 3)}`}>
        {shown.map((r) => <ReviewCard key={r.id} review={r} />)}
      </div>
      {showAllLink && (
        <div className="section-foot section-foot-center">
          <Link className="btn btn-ghost" href="/reviews">
            Alle reviews lezen
            <span className="btn-orb btn-orb-light"><ArrowUpRight color="#1b4b8f" size={13} /></span>
          </Link>
        </div>
      )}
    </div>
  );
}
