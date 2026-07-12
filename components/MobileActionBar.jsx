'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { PhoneIcon, WhatsAppIcon, ArrowUpRight } from './icons.jsx';
import { site } from '../src/data/site';

/**
 * Sticky bottom bar on mobile: Bel / WhatsApp / Offerte (blueprint §7).
 * Slides in only after the visitor scrolls past the hero — it must never
 * cover the 3D house animation. On subpages (no .hero) a small scroll
 * threshold is used instead. Safe-area aware via CSS padding.
 */
export default function MobileActionBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.querySelector('.hero');
    if (hero && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        ([e]) => setVisible(!e.isIntersecting),
        { rootMargin: '-64px 0px 0px 0px' },
      );
      io.observe(hero);
      return () => io.disconnect();
    }
    const onScroll = () => setVisible(window.scrollY > 220);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className={`mab${visible ? ' mab-visible' : ''}`}
      role="navigation"
      aria-label="Snel contact"
      aria-hidden={!visible}
    >
      <a className="mab-bel" href={site.phoneHref} tabIndex={visible ? 0 : -1}>
        <PhoneIcon size={15} color="#fff" />
        Bel
      </a>
      <a className="mab-wa" href={site.whatsapp} target="_blank" rel="noopener noreferrer" tabIndex={visible ? 0 : -1}>
        <WhatsAppIcon size={16} />
        WhatsApp
      </a>
      <Link className="mab-offerte" href="/offerte" tabIndex={visible ? 0 : -1}>
        Offerte
        <ArrowUpRight size={13} />
      </Link>
    </div>
  );
}
