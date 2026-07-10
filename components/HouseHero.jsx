'use client';

import { useEffect, useRef } from 'react';

/**
 * Drop-in hero animation: a photorealistic brick house that assembles
 * itself piece by piece — tiles, ridge caps, zinc valleys, gutters,
 * Velux and chimney all arrive separately.
 *
 * The WebGL canvas is fully transparent: whatever background the section
 * has (color, gradient, image) shows through. Only a soft contact shadow
 * grounds the house.
 *
 * Props:
 *  - assemblySeconds: compress the whole choreography into N seconds
 *                     (null = original ~12.5s pacing)
 *  - quality: 'auto' | 'high' | 'med'
 *  - className / style: applied to the container div
 */
export default function HouseHero({ assemblySeconds = null, cameraDistance = 1, quality = 'auto', className, style }) {
  const containerRef = useRef(null);

  useEffect(() => {
    let hero = null;
    let cancelled = false;
    const q = quality === 'auto'
      ? (window.innerWidth < 900 || (navigator.deviceMemory && navigator.deviceMemory <= 4) ? 'med' : 'high')
      : quality;
    // dynamic import keeps three/gsap out of the server bundle entirely
    import('../lib/house/houseScene.js').then((mod) => {
      if (cancelled || !containerRef.current) return;
      hero = mod.createHouseScene({
        container: containerRef.current,
        quality: q,
        assemblySeconds,
        cameraDistance,
      });
    });
    return () => {
      cancelled = true;
      hero?.dispose();
    };
  }, [quality, assemblySeconds, cameraDistance]);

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
