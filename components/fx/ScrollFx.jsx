'use client';

import { useEffect } from 'react';

/**
 * ScrollFx — once-only entrance reveals for [data-reveal] elements
 * (fade + 8px rise, ≤400ms, ease-out; 60ms stagger inside
 * [data-reveal-group] parents). Mount once in the root layout.
 *
 * Progressive enhancement: the hiding CSS is gated on html.fx-ready,
 * so without JS (or with reduced motion) everything is simply visible.
 */
export default function ScrollFx() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = document.documentElement;
    root.classList.add('fx-ready');

    document.querySelectorAll('[data-reveal-group]').forEach((group) => {
      group.querySelectorAll(':scope [data-reveal]').forEach((el, i) => {
        el.style.transitionDelay = `${Math.min(i * 60, 300)}ms`;
      });
    });

    const els = document.querySelectorAll('[data-reveal]');
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) { e.target.classList.add('is-revealed'); io.unobserve(e.target); }
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    els.forEach((el) => io.observe(el));

    return () => { io.disconnect(); root.classList.remove('fx-ready'); };
  }, []);
  return null;
}
