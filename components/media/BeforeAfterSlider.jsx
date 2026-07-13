'use client';

import { useEffect, useRef } from 'react';
import SmartImage from './SmartImage.jsx';

/**
 * <BeforeAfterSlider> — draggable image comparison.
 *
 * Mechanics (the part that must stay correct):
 * - both images are FULL-SIZE stacked fills; the top (before) layer is
 *   masked with clip-path: inset() driven by the --ba-pos custom property.
 *   Nothing is ever width-resized → zero distortion, GPU-cheap.
 * - during drag we write --ba-pos straight onto the root element via refs.
 *   React renders exactly once; there are NO state updates per move.
 *   (Verify: React DevTools → highlight updates → drag = no flashes.)
 * - Pointer Events unify mouse/touch/pen; the whole frame is tap/click-to-
 *   position, the handle is the keyboard surface (role="slider", arrows
 *   ±5%, Home/End) — WAI-ARIA slider pattern.
 * - one gentle 48→52→50% nudge sweep on first viewport entry teaches
 *   draggability; cancelled by any interaction, skipped for
 *   prefers-reduced-motion.
 *
 * Props:
 *   before / after   image srcs (before = left / top)
 *   alt              base alt text ("… voor de renovatie" is appended)
 *   labels           [beforeLabel, afterLabel] default ['Voor', 'Na']
 *   startPosition    0–100, default 50
 *   orientation      'vertical' (divider ⇅ default) | 'horizontal'
 *   aspect           aspect-ratio of the frame, default '16/10'
 *   priority         eager-load images (featured, above-the-fold instance)
 *   sizes            next/image sizes hint
 */
export default function BeforeAfterSlider({
  before,
  after,
  alt = 'Dakproject',
  labels = ['Voor', 'Na'],
  startPosition = 50,
  orientation = 'vertical',
  aspect = '16/10',
  priority = false,
  sizes = '(max-width: 1000px) 100vw, 60vw',
  className = '',
}) {
  const rootRef = useRef(null);
  const handleRef = useRef(null);
  const posRef = useRef(startPosition);
  const draggingRef = useRef(false);
  const interactedRef = useRef(false);
  const nudgeRaf = useRef(0);
  const vertical = orientation !== 'horizontal';

  const setPos = (v) => {
    const p = Math.max(0, Math.min(100, v));
    posRef.current = p;
    const root = rootRef.current;
    if (root) {
      root.style.setProperty('--ba-pos', `${p}%`);
      root.style.setProperty('--ba-posn', String(p));
    }
    handleRef.current?.setAttribute('aria-valuenow', String(Math.round(p)));
  };

  const posFromEvent = (e) => {
    const r = rootRef.current.getBoundingClientRect();
    return vertical
      ? ((e.clientX - r.left) / r.width) * 100
      : ((e.clientY - r.top) / r.height) * 100;
  };

  const stopNudge = () => {
    interactedRef.current = true;
    if (nudgeRaf.current) { cancelAnimationFrame(nudgeRaf.current); nudgeRaf.current = 0; }
  };

  const onPointerDown = (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    stopNudge();
    draggingRef.current = true;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    setPos(posFromEvent(e));
    handleRef.current?.focus({ preventScroll: true });
    e.preventDefault(); // no text-select / native image drag
  };
  const onPointerMove = (e) => { if (draggingRef.current) setPos(posFromEvent(e)); };
  const endDrag = () => { draggingRef.current = false; };

  const onKeyDown = (e) => {
    const step = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5 }[e.key];
    if (step !== undefined) { stopNudge(); setPos(posRef.current + step); e.preventDefault(); }
    else if (e.key === 'Home') { stopNudge(); setPos(0); e.preventDefault(); }
    else if (e.key === 'End') { stopNudge(); setPos(100); e.preventDefault(); }
  };

  /* discoverability nudge: one 48→52→50 sweep on first viewport entry */
  useEffect(() => {
    setPos(startPosition); // also initialises --ba-posn for the label fades
    const root = rootRef.current;
    if (!root || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || interactedRef.current) return;
      io.disconnect();
      const from = posRef.current;
      const t0 = performance.now();
      const DUR = 1000; // deliberate exception to the 400ms rule: a hint, not a transition
      const tick = (now) => {
        const t = Math.min(1, (now - t0) / DUR);
        // eased triple-keyframe sweep: 0 → −2 → +2 → 0 around the start pos
        const sweep = Math.sin(t * Math.PI * 2) * -2 * Math.sin(Math.min(1, t * 1.6) * Math.PI * 0.5);
        setPos(from + sweep);
        if (t < 1 && !interactedRef.current) nudgeRaf.current = requestAnimationFrame(tick);
        else if (!interactedRef.current) setPos(from);
      };
      nudgeRaf.current = requestAnimationFrame(tick);
    }, { threshold: 0.55 });
    io.observe(root);
    return () => { io.disconnect(); stopNudge(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startPosition]);

  return (
    <div
      ref={rootRef}
      className={`ba ${className}`}
      data-orient={vertical ? 'vertical' : 'horizontal'}
      style={{ '--ba-pos': `${startPosition}%`, '--ba-posn': startPosition, aspectRatio: aspect }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      {/* AFTER = base layer (right/bottom side stays visible) */}
      <SmartImage fill src={after} alt={`${alt} — na de renovatie`} sizes={sizes} priority={priority} />
      {/* BEFORE = top layer, clipped to the divider */}
      <div className="ba-top" aria-hidden="true">
        <SmartImage fill src={before} alt="" sizes={sizes} priority={priority} />
      </div>

      <span className="ba-label ba-label-before">{labels[0]}</span>
      <span className="ba-label ba-label-after">{labels[1]}</span>

      <div className="ba-divider" aria-hidden="true" />
      <button
        ref={handleRef}
        type="button"
        suppressHydrationWarning
        className="ba-handle"
        role="slider"
        aria-label={`Vergelijk ${labels[0].toLowerCase()} en ${labels[1].toLowerCase()}: ${alt}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(startPosition)}
        aria-orientation={vertical ? 'horizontal' : 'vertical'}
        onKeyDown={onKeyDown}
      >
        <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">
          <path d="M9.5 6 4 12l5.5 6M14.5 6 20 12l-5.5 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  );
}
