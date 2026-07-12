'use client';

import { useRef } from 'react';

/**
 * Magnetic — subtle cursor attraction for primary CTAs (2–3px max).
 * Wrap exactly one interactive child. Pointer-fine devices only,
 * inert for touch and prefers-reduced-motion. No rAF needed: one
 * transform write per pointermove is cheaper than scheduling.
 */
export default function Magnetic({ children, strength = 3, className = '' }) {
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    if (!el || e.pointerType !== 'mouse') return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = el.getBoundingClientRect();
    const dx = ((e.clientX - r.left) / r.width - 0.5) * 2;  // −1 … 1
    const dy = ((e.clientY - r.top) / r.height - 0.5) * 2;
    el.style.transform = `translate(${(dx * strength).toFixed(1)}px, ${(dy * strength).toFixed(1)}px)`;
  };
  const reset = () => { if (ref.current) ref.current.style.transform = ''; };

  return (
    <span ref={ref} className={`magnetic ${className}`} onPointerMove={onMove} onPointerLeave={reset}>
      {children}
    </span>
  );
}
