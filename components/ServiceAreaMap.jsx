'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import 'leaflet/dist/leaflet.css';
import { cities } from '../src/data/cities';
import { routes } from '../src/data/site';

/**
 * Live service-area map — REAL map tiles (user request), zero API keys:
 * Leaflet + Carto "light" basemap over OpenStreetMap data (free with the
 * attribution we render). The Leaflet JS (~42 kB gz) is loaded ONLY when
 * the section scrolls near the viewport (dynamic import behind an
 * IntersectionObserver), so it never touches the critical path; the CSS
 * ships with the page (~4 kB gz). Tiles are warm-muted via CSS filter so
 * the map reads branded, not Google-blue.
 *
 * Pins come from the real coordinates in src/data/cities.ts (Wave-2
 * cities auto-appear). Alive: staggered pin drop on load, pulsing HQ pin,
 * hover pin ⇄ hover list cross-highlight, tooltip "Dakdekker {stad} →",
 * click navigates to the city page. Reduced motion: pins simply appear.
 */

const PIN_SVG = `
<svg viewBox="0 0 30 38" width="30" height="38" aria-hidden="true">
  <path class="lpin-body" d="M15 37C7.5 26.5 4 21.5 4 14.8A11 11 0 1 1 26 14.8C26 21.5 22.5 26.5 15 37Z"/>
  <circle class="lpin-core" cx="15" cy="14.6" r="4.4"/>
</svg>`;

export default function ServiceAreaMap() {
  const [active, setActive] = useState(null);
  const [failed, setFailed] = useState(false);
  const panelRef = useRef(null);
  const mapRef = useRef(null);
  const markersRef = useRef({});

  const pinned = cities.filter((c) => c.coordinates);

  /* boot Leaflet when the panel approaches the viewport (once) */
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    let disposed = false;

    const boot = async () => {
      try {
        const L = (await import('leaflet')).default;
        if (disposed || mapRef.current) return;
        const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

        const map = L.map(panel, {
          zoomControl: true,
          scrollWheelZoom: false,           // never trap page scroll
          dragging: matchMedia('(pointer: fine)').matches,
          touchZoom: false,
          attributionControl: true,
        });
        mapRef.current = map;
        map.attributionControl.setPrefix(false);

        L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager_nolabels/{z}/{x}/{y}{r}.png', {
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
          subdomains: 'abcd',
          maxZoom: 12,
          minZoom: 7,
        }).addTo(map);

        const bounds = [];
        pinned.forEach((c, i) => {
          const { lat, lng } = c.coordinates;
          bounds.push([lat, lng]);
          const hq = c.slug === 'amsterdam';
          const icon = L.divIcon({
            className: `lpin${hq ? ' lpin-hq' : ''}${reduced ? ' lpin-still' : ''}`,
            html: `<span class="lpin-wrap" style="--pin-i:${i}">${hq ? '<span class="lpin-pulse"></span>' : ''}${PIN_SVG}</span>`,
            iconSize: [30, 38],
            iconAnchor: [15, 37],
            tooltipAnchor: [0, -34],
          });
          const m = L.marker([lat, lng], { icon, title: `Dakdekker ${c.name}` }).addTo(map);
          m.bindTooltip(`Dakdekker ${c.name} →`, { direction: 'top', className: 'area-tipl' });
          m.on('mouseover', () => setActive(c.slug));
          m.on('mouseout', () => setActive(null));
          m.on('click', () => { window.location.href = routes.city(c.slug); });
          markersRef.current[c.slug] = m;
        });
        map.fitBounds(bounds, { padding: [46, 46] });
      } catch {
        setFailed(true); // tiles/CDN blocked: keep the styled panel + list
      }
    };

    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { io.disconnect(); boot(); }
    }, { rootMargin: '400px 0px' });
    io.observe(panel);

    return () => {
      disposed = true;
      io.disconnect();
      mapRef.current?.remove();
      mapRef.current = null;
      markersRef.current = {};
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* list hover → highlight marker + show its tooltip */
  const hot = (slug) => {
    setActive(slug);
    const m = markersRef.current[slug];
    m?.getElement()?.classList.add('is-hot');
    m?.openTooltip();
  };
  const cold = (slug) => {
    setActive(null);
    const m = markersRef.current[slug];
    m?.getElement()?.classList.remove('is-hot');
    m?.closeTooltip();
  };

  return (
    <div className="area-grid">
      {/* copy + linked city list (left, editorial) */}
      <div className="area-copy" data-reveal>
        <span className="badge badge-light"><span className="badge-dot" />Werkgebied</span>
        <h2>Binnen 24 uur op uw dak,<br />in de hele Randstad</h2>
        <p className="area-intro">
          Eigen dakdekkers, dagelijks onderweg van Almere tot Rotterdam.
          Geen onderaannemers, geen voorrijkosten — wél iemand die uw
          woningtype kent.
        </p>
        <ul className="area-list">
          {pinned.map((c) => (
            <li key={c.slug}>
              <Link
                href={routes.city(c.slug)}
                className={active === c.slug ? 'is-hot' : ''}
                onMouseEnter={() => hot(c.slug)}
                onMouseLeave={() => cold(c.slug)}
                onFocus={() => hot(c.slug)}
                onBlur={() => cold(c.slug)}
              >
                <span className="area-check" aria-hidden="true">
                  <svg viewBox="0 0 12 12" width="11" height="11"><path d="M2 6.2 4.8 9 10 3.4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
                Dakdekker {c.name}
              </Link>
            </li>
          ))}
        </ul>
        <Link className="area-all" href="/werkgebied">Heel het werkgebied bekijken →</Link>
      </div>

      {/* the real map (right, weighted larger) */}
      <div className="area-map roof-corner" data-reveal="blur">
        <div
          ref={panelRef}
          className="area-leaflet"
          role="region"
          aria-label="Kaart van ons werkgebied in de Randstad"
        />
        {failed && (
          <p className="area-map-fallback">
            Kaart kon niet laden — bekijk <Link href="/werkgebied">ons volledige werkgebied</Link>.
          </p>
        )}
      </div>
    </div>
  );
}
