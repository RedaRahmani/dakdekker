'use client';

import { useEffect, useRef, useState } from 'react';

// kick off the heavy chunk (three/gsap/scene) the moment this module is
// parsed in the browser — saves the hydration wait before the old
// effect-time import; the effect below awaits this same promise.
const scenePromise = typeof window !== 'undefined'
  ? import('../lib/house/houseScene.js')
  : null;

/**
 * Drop-in hero animation: a photorealistic brick house that assembles
 * itself piece by piece — tiles, ridge caps, zinc valleys, gutters,
 * Velux and chimney all arrive separately.
 *
 * The WebGL canvas is fully transparent: whatever background the section
 * has (color, gradient, image) shows through. Only a soft contact shadow
 * grounds the house.
 *
 * While the scene builds (procedural textures + geometry), a lightweight
 * "blueprint" skeleton is shown; the scene factory is async and yields to
 * the browser between build phases, so the page never freezes, and it
 * prewarms all shaders/textures so the assembly plays without hitches.
 * The animation starts the moment the scene is ready.
 *
 * Props:
 *  - assemblySeconds: compress the whole choreography into N seconds
 *                     (null = original ~12.5s pacing)
 *  - quality: 'auto' | 'high' | 'med'
 *  - className / style: applied to the container div
 */
/* auto quality gate. navigator.deviceMemory is Chromium-only, so Safari/iPad
   needs the touch+screen heuristic — otherwise iPads would always get 'high'.
   A runtime FPS check inside houseScene.js downgrades further if needed. */
function pickQuality() {
  if (window.innerWidth < 900) return ['med', 'narrow viewport'];
  const mem = navigator.deviceMemory;
  if (mem) return mem <= 4 ? ['med', `deviceMemory=${mem}`] : ['high', `deviceMemory=${mem}`];
  if (navigator.maxTouchPoints > 1 && screen.width < 1200) {
    return ['med', 'touch device without deviceMemory (Safari/iPad heuristic)'];
  }
  return ['high', 'desktop default'];
}

export default function HouseHero({ assemblySeconds = null, cameraDistance = 1, quality = 'auto', className, style }) {
  const containerRef = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let hero = null;
    let cancelled = false;
    setReady(false);
    const [q, why] = quality === 'auto' ? pickQuality() : [quality, 'explicit prop'];
    if (process.env.NODE_ENV !== 'production') {
      console.info(`[HouseHero] quality gate → ${q} (${why})`);
    }
    // dynamic import keeps three/gsap out of the server bundle entirely
    (scenePromise ?? import('../lib/house/houseScene.js')).then(async (mod) => {
      if (cancelled || !containerRef.current) return;
      const h = await mod.createHouseScene({
        container: containerRef.current,
        quality: q,
        assemblySeconds,
        cameraDistance,
        aborted: () => cancelled,
        debug: process.env.NODE_ENV !== 'production',
      });
      if (!h) return; // build was aborted mid-flight and cleaned itself up
      if (cancelled) { h.dispose(); return; }
      hero = h;
      setReady(true);
    }).catch((err) => {
      // never leave the skeleton pulsing forever: surface the error and get
      // out of the way (the hero section's sky background stands on its own)
      console.error('[HouseHero] 3D scene failed to start:', err);
      if (!cancelled) setReady(true);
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
      style={{ position: 'relative', width: '100%', height: '100%', ...style }}
      aria-label="Animatie: een woning bouwt zichzelf op, met het dak als middelpunt"
      role="img"
    >
      <div className="hh-skeleton" style={{ opacity: ready ? 0 : 1 }} aria-hidden="true">
        <svg viewBox="0 0 96 76">
          <path d="M14 40 L48 14 L82 40 M20 36 V66 H76 V36 M62 24 V10 H70 V18 M42 66 V52 H54 V66" />
        </svg>
      </div>
      <style>{`
        .hh-skeleton {
          position: absolute;
          inset: 0;
          z-index: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          pointer-events: none;
          transition: opacity 0.45s ease;
        }
        .hh-skeleton svg {
          width: clamp(90px, 24%, 170px);
          animation: hhPulse 2s ease-in-out infinite;
        }
        .hh-skeleton path {
          fill: none;
          stroke: rgba(44, 50, 62, 0.55);
          stroke-width: 2.5;
          stroke-linecap: round;
          stroke-linejoin: round;
          stroke-dasharray: 300;
          stroke-dashoffset: 300;
          animation: hhDraw 2.4s ease-in-out infinite;
        }
        @keyframes hhDraw {
          55% { stroke-dashoffset: 0; }
          100% { stroke-dashoffset: -300; }
        }
        @keyframes hhPulse {
          0%, 100% { opacity: 0.5; transform: scale(1); }
          50% { opacity: 0.85; transform: scale(1.03); }
        }
        @media (prefers-reduced-motion: reduce) {
          .hh-skeleton svg, .hh-skeleton path { animation: none; }
          .hh-skeleton path { stroke-dashoffset: 0; }
        }
      `}</style>
    </div>
  );
}
