'use client';

import { useEffect, useRef } from 'react';

/**
 * Drop-in hero animation: a photorealistic brick house that assembles
 * itself, roof-first in spirit — tiles, ridge caps, zinc valleys, gutters,
 * Velux and chimney all arrive as separate pieces.
 *
 * The WebGL canvas is fully transparent: whatever background the section
 * has (color, gradient, image) shows through. Only a soft contact shadow
 * grounds the house.
 *
 * Props:
 *  - quality: 'high' | 'med'  (med = lighter shadows/DPR for weak devices)
 *  - className / style: applied to the container div
 */
export default function HouseHero({ quality = 'high', className, style }) {
  const containerRef = useRef(null);

  useEffect(() => {
    let hero = null;
    let cancelled = false;
    // dynamic import keeps three/gsap out of the server bundle entirely
    import('../lib/house/houseScene.js').then((mod) => {
      if (cancelled || !containerRef.current) return;
      hero = mod.createHouseScene({ container: containerRef.current, quality });
    });
    return () => {
      cancelled = true;
      hero?.dispose();
    };
  }, [quality]);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ width: '100%', height: '100%', ...style }}
      aria-label="Animatie: een woning bouwt zichzelf op, met het dak als middelpunt"
      role="img"
    />
  );
}
