'use client';

import { useRef } from 'react';
import { GoogleG, Star, VerifiedIcon } from './icons.jsx';
import { site } from '../src/data/site';

/**
 * Auto-scrolling Google-review marquee — the trust centerpiece.
 * - continuous CSS drift (GPU transform, one keyframe animation)
 * - pauses on hover; pointer-drag scrubs it and the drift RESUMES from
 *   wherever you leave it (we convert the dragged offset back into a
 *   negative animation-delay — no re-render, no library)
 * - touch: vertical page scroll stays native (touch-action: pan-y),
 *   horizontal drags control the marquee
 * - prefers-reduced-motion: no drift, cards become a native scroll row
 * - SEED DATA: cards come from src/data/reviews.ts; swap for the live
 *   Google Reviews API in Phase 2 (blueprint §6) without layout changes.
 */
export default function ReviewsMarquee({ reviews }) {
  const trackRef = useRef(null);
  const drag = useRef({ on: false, x0: 0, base: 0 });

  const readX = () => {
    const m = getComputedStyle(trackRef.current).transform;
    if (m === 'none') return 0;
    return parseFloat(m.split(',')[4] || '0') || 0;
  };

  const onPointerDown = (e) => {
    const track = trackRef.current;
    if (!track || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    drag.current = { on: true, x0: e.clientX, base: readX() };
    track.style.animationPlayState = 'paused';
    track.style.animationName = 'none';
    track.style.transform = `translateX(${drag.current.base}px)`;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };
  const onPointerMove = (e) => {
    if (!drag.current.on) return;
    const half = trackRef.current.scrollWidth / 2;
    let x = drag.current.base + (e.clientX - drag.current.x0);
    x = ((x % half) + half) % half - half; // wrap into [-half, 0)
    trackRef.current.style.transform = `translateX(${x}px)`;
  };
  const endDrag = () => {
    if (!drag.current.on) return;
    drag.current.on = false;
    const track = trackRef.current;
    const half = track.scrollWidth / 2;
    const x = readX();
    // resume the drift from the dragged position
    const DURATION = 60; // keep in sync with --marquee-dur
    track.style.transform = '';
    track.style.animationName = '';
    track.style.animationDelay = `${(x / half) * DURATION}s`;
    track.style.animationPlayState = '';
  };

  const cards = [...reviews, ...reviews]; // doubled track for a seamless loop

  return (
    <div className="rm" data-reveal>
      {/* bold aggregate anchor */}
      <div className="rm-anchor">
        <span className="rm-big">{String(site.rating.value).replace('.', ',')}</span>
        <span className="rm-anchor-meta">
          <h2 className="rm-title">Wat klanten over ons zeggen</h2>
          <span className="rm-stars" aria-label={`${site.rating.value} van 5 sterren`}>
            <Star size={17} /><Star size={17} /><Star size={17} /><Star size={17} /><Star size={17} />
          </span>
          <span className="rm-count"><GoogleG size={15} /> {site.rating.count}+ reviews op Google</span>
        </span>
      </div>

      <div
        className="rm-viewport"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div className="rm-track" ref={trackRef}>
          {cards.map((r, i) => (
            <article className="rm-card" key={`${r.id}-${i}`} aria-hidden={i >= reviews.length}>
              <header className="rm-head">
                <span className="rm-avatar" aria-hidden="true">{r.name.charAt(0)}</span>
                <span className="rm-who">
                  <b>{r.name}</b>
                  <small>{r.city}</small>
                </span>
                <GoogleG size={20} />
              </header>
              <span className="rm-row">
                <span className="rm-stars">
                  {Array.from({ length: r.rating }).map((_, s) => <Star key={s} size={13} />)}
                </span>
                <time className="rm-date" dateTime={r.date}>
                  {new Date(r.date).toLocaleDateString('nl-NL', { month: 'short', year: 'numeric' })}
                </time>
              </span>
              <blockquote>{r.text}</blockquote>
              <footer className="rm-foot">
                <VerifiedIcon size={14} /> Geverifieerd · via Google
              </footer>
            </article>
          ))}
        </div>
        <span className="rm-fade rm-fade-l" aria-hidden="true" />
        <span className="rm-fade rm-fade-r" aria-hidden="true" />
      </div>
    </div>
  );
}
