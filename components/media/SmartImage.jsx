import Image from 'next/image';

/**
 * SmartImage — the site's single way to put an image on a page.
 *
 * - zero CLS: standalone mode renders inside an aspect-ratio box
 *   (`aspect` prop, e.g. "16/10"), fill mode stretches into a positioned
 *   parent (used by BeforeAfterSlider)
 * - blur-up placeholder by default (generic soft gradient until real
 *   per-image blurhashes exist — pass `blurDataURL` to override)
 * - rounded corners from the design system (`radius`, default 22px to
 *   match the card language; pass 0 inside clipped parents)
 * - optional `overlay` slot for text-on-image gradients
 *
 * ART DIRECTION (before/after photography, keep this when real WebPs land):
 * - before-images: slightly desaturated & cooler grade (−10 sat, +5 cool)
 * - after-images:  warmer grade, golden-hour bias — the grading itself
 *   sells the transformation. Shoot both from the SAME standpoint/focal.
 * SVG placeholders are marked `unoptimized` (the Next optimizer doesn't
 * serve local SVGs); real .webp files go through the optimizer untouched.
 */

// generic 8×5 warm-grey blur-up so photos never pop in from white
// (URL-encoded, not Buffer: this file ships to the client via the slider)
const GENERIC_BLUR =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="8" height="5"><rect width="8" height="5" fill="#b8bcc4"/><rect y="3" width="8" height="2" fill="#9aa0a8"/></svg>',
  );

export default function SmartImage({
  src,
  alt,
  aspect = null,        // "16/10" → standalone aspect-ratio box
  fill = false,         // true → fill a positioned parent (slider layers)
  radius = 22,
  overlay = null,
  priority = false,
  sizes = '100vw',
  blurDataURL = GENERIC_BLUR,
  className = '',
  style,
}) {
  const isSvg = typeof src === 'string' && src.endsWith('.svg');
  const img = (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      unoptimized={isSvg}
      placeholder={isSvg ? 'empty' : 'blur'}
      blurDataURL={blurDataURL}
      style={{ objectFit: 'cover' }}
      draggable={false}
    />
  );

  if (fill) {
    // parent provides position + clipping; keep this layer transparent
    return (
      <span className={`smart-img smart-img-fill ${className}`} style={style}>
        {img}
        {overlay}
      </span>
    );
  }

  return (
    <span
      className={`smart-img ${className}`}
      style={{ aspectRatio: aspect ?? '16/10', borderRadius: radius, ...style }}
    >
      {img}
      {overlay}
    </span>
  );
}
