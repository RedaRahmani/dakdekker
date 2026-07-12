import Link from 'next/link';
import BeforeAfterSlider from './media/BeforeAfterSlider.jsx';
import Magnetic from './fx/Magnetic.jsx';
import { ArrowUpRight, PinIcon, Star } from './icons.jsx';
import { projects } from '../src/data/projects';
import { services } from '../src/data/services';
import { routes } from '../src/data/site';

const serviceName = (slug) => services.find((s) => s.slug === slug)?.name ?? slug;

/**
 * "Ons werk" — before/after showcase (blueprint: proof > claims).
 * One featured comparison with the project story beside it, then a
 * 3-up grid (scroll-snap carousel with edge-peek on mobile).
 * Driven entirely by src/data/projects.ts: adding a project =
 * one folder in /public/images/projects/ + one data entry.
 */
export default function WorkShowcase() {
  const withImages = projects.filter((p) => p.images);
  const featured = withImages.find((p) => p.featured) ?? withImages[0];
  const rest = withImages.filter((p) => p !== featured).slice(0, 3);
  if (!featured) return null;

  return (
    <section className="section work" id="projecten">
      <div className="container">
        <span className="ghost-word" aria-hidden="true">VAKWERK</span>
        <div className="section-head" data-reveal>
          <span className="badge badge-light"><span className="badge-dot" />Ons werk</span>
          <h2>Zie het verschil dat vakwerk maakt</h2>
          <p>
            Sleep de verdeler over echte projecten: links de situatie die wij aantroffen,
            rechts het dak dat we achterlieten. Elke klus met adres, materialen en de
            review van de bewoner.
          </p>
        </div>

        {/* featured comparison + project story */}
        <div className="work-featured" data-reveal>
          <BeforeAfterSlider
            className="work-featured-slider"
            before={featured.images.before}
            after={featured.images.after}
            alt={featured.title}
            aspect="16/10"
            priority
            sizes="(max-width: 1000px) 100vw, 58vw"
          />
          <aside className="work-meta">
            <span className="work-city"><PinIcon size={13} />{featured.cityName}</span>
            <h3>{featured.title.split(' — ')[0]}</h3>
            <dl className="work-facts">
              <div><dt>Locatie</dt><dd>{featured.street}, {featured.cityName}</dd></div>
              <div><dt>Materialen</dt><dd>{featured.materials.slice(0, 2).join(' · ')}</dd></div>
              <div><dt>Doorlooptijd</dt><dd>{featured.duration} · {featured.surface}</dd></div>
            </dl>
            <blockquote className="work-quote">
              <span className="work-quote-stars" aria-hidden="true">
                <Star size={12} /><Star size={12} /><Star size={12} /><Star size={12} /><Star size={12} />
              </span>
              “{featured.reviewQuote.text}”
              <cite>— {featured.reviewQuote.name}</cite>
            </blockquote>
            <Link className="work-more" href={routes.project(featured.slug)}>
              Bekijk dit project <ArrowUpRight size={12} color="currentColor" />
            </Link>
          </aside>
        </div>

        {/* 3-up grid → scroll-snap carousel with edge-peek on mobile */}
        <div className="work-grid" data-reveal-group>
          {rest.map((p) => (
            <article className="work-card" data-reveal key={p.slug}>
              <BeforeAfterSlider
                before={p.images.before}
                after={p.images.after}
                alt={p.title}
                aspect="4/3"
                sizes="(max-width: 1000px) 86vw, 30vw"
              />
              <div className="work-card-meta">
                <span className="work-city"><PinIcon size={12} />{p.cityName}</span>
                <span className="work-tag">{serviceName(p.serviceSlug)}</span>
              </div>
              <h3><Link href={routes.project(p.slug)}>{p.title.split(' — ')[0]}</Link></h3>
            </article>
          ))}
        </div>

        <div className="section-foot work-ctas" data-reveal>
          <Link className="btn btn-ghost" href="/projecten">
            Bekijk alle projecten
            <span className="btn-orb btn-orb-light"><ArrowUpRight color="#1b4b8f" size={13} /></span>
          </Link>
          <Magnetic>
            <Link className="btn btn-plan" href="/offerte">
              Plan een gratis inspectie
              <span className="btn-orb"><ArrowUpRight size={13} /></span>
            </Link>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
