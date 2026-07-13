/* Small inline SVG icon set for the Roofora home page. */

export function ArrowUpRight({ size = 13, color = '#fff', strokeWidth = 2 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7 17 17 7M9 7h8v8" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Chevron({ size = 11, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m6 9 6 6 6-6" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function VideoCam({ size = 16, color = '#2f5bff' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2.5" y="6" width="13" height="12" rx="3.5" fill={color} />
      <path d="M16.5 10.6 20 8.4a1 1 0 0 1 1.5.9v5.4a1 1 0 0 1-1.5.9l-3.5-2.2v-2.8Z" fill={color} />
    </svg>
  );
}

export function Star({ size = 13, color = '#f6a723' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 2.6 14.8 8.4l6.4.8-4.7 4.4 1.2 6.3L12 16.8 6.3 19.9l1.2-6.3L2.8 9.2l6.4-.8L12 2.6Z"
        fill={color}
      />
    </svg>
  );
}

export function PersonSil({ tone = 'rgba(255,255,255,0.85)' }) {
  return (
    <svg width="100%" height="100%" viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="12" r="5.4" fill={tone} />
      <path d="M4.5 30c1.6-6 6.1-9 11.5-9s9.9 3 11.5 9" fill={tone} />
    </svg>
  );
}

/**
 * Brand lockup: the 3D roof mark (public/images/brand/, derived from the
 * supplied logo) + adaptive "Roofora" wordmark. The word stays HTML so it
 * flips white/ink with the header/footer surface — the baked-in anthracite
 * "dakdekker" lettering in the source PNG can't do that. Full original
 * lockup: /images/brand/logo-full.png. Mark aspect 1.848 (296x160 asset).
 */
export function RooforaLogo({ height = 34 }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
      <img
        src="/images/brand/logo-mark.png"
        alt=""
        aria-hidden="true"
        height={height}
        width={Math.round(height * 1.848)}
        style={{ display: 'block', transform: 'translateY(3px)' }} /* chimney tops the image: drop it 3px so the roof body levels with the word */
      />
      <span className="logo-word">dakdekker</span>
    </span>
  );
}

export function PhoneIcon({ size = 15, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5.5 3h3l1.7 4.3-2 1.5a12.5 12.5 0 0 0 6 6l1.5-2L20 14.5v3A2.5 2.5 0 0 1 17.5 20 15.5 15.5 0 0 1 4 6.5 2.5 2.5 0 0 1 5.5 3Z"
        fill={color}
      />
    </svg>
  );
}

export function WhatsAppIcon({ size = 17, color = '#fff' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 2a9.9 9.9 0 0 0-8.5 15L2 22l5.2-1.4A10 10 0 1 0 12 2Zm5.7 14.1c-.24.68-1.4 1.3-1.93 1.34-.52.05-1 .24-3.4-.7-2.87-1.14-4.7-4.05-4.84-4.24-.14-.19-1.16-1.55-1.16-2.95 0-1.4.73-2.09 1-2.37.26-.29.57-.36.76-.36l.55.01c.18 0 .41-.07.65.5.24.58.83 2 .9 2.15.07.14.12.31.02.5-.1.19-.14.3-.29.47l-.43.51c-.14.14-.3.3-.13.58.17.29.74 1.22 1.6 1.98 1.1.97 2 1.28 2.29 1.42.29.14.45.12.62-.07.17-.2.72-.84.9-1.13.2-.29.38-.24.63-.14.26.1 1.63.77 1.9.9.29.15.47.22.54.34.07.12.07.68-.17 1.35Z"
        fill={color}
      />
    </svg>
  );
}

export function ShieldIcon({ size = 15, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 2.5 4.5 5.4v6.1c0 4.6 3.2 8.2 7.5 9.9 4.3-1.7 7.5-5.3 7.5-9.9V5.4L12 2.5Z" fill={color} opacity="0.18" />
      <path d="M12 2.5 4.5 5.4v6.1c0 4.6 3.2 8.2 7.5 9.9 4.3-1.7 7.5-5.3 7.5-9.9V5.4L12 2.5Z" stroke={color} strokeWidth="1.8" strokeLinejoin="round" />
      <path d="m8.7 11.7 2.3 2.3 4.3-4.5" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function EuroIcon({ size = 15, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M17.5 5.8A7.3 7.3 0 0 0 6.6 8.5M17.5 18.2a7.3 7.3 0 0 1-10.9-2.7M4 10.4h9M4 13.6h8" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function CheckIcon({ size = 13, color = 'currentColor', strokeWidth = 2.6 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m4.5 12.5 5 5 10-11" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PinIcon({ size = 15, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 21.5S5 14.9 5 9.8a7 7 0 1 1 14 0c0 5.1-7 11.7-7 11.7Z" stroke={color} strokeWidth="1.9" strokeLinejoin="round" />
      <circle cx="12" cy="9.8" r="2.6" stroke={color} strokeWidth="1.9" />
    </svg>
  );
}

export function WrenchIcon({ size = 20, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20.7 6.3a5.4 5.4 0 0 1-7.2 6.5l-6.3 6.4a2.1 2.1 0 0 1-3-3l6.4-6.3a5.4 5.4 0 0 1 6.5-7.2L14 6l.6 3.4L18 10l2.7-3.7Z"
        stroke={color}
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function RoofIcon({ size = 20, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m3 12 9-8 9 8M6.5 9.9V19h11V9.9" stroke={color} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10 19v-5h4v5" stroke={color} strokeWidth="1.9" strokeLinejoin="round" />
    </svg>
  );
}

export function BoltIcon({ size = 20, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M13 2.5 4.5 13.5H11l-1 8 8.5-11H12l1-8Z" stroke={color} strokeWidth="1.9" strokeLinejoin="round" />
    </svg>
  );
}

export function LayersIcon({ size = 20, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m12 3 9 5-9 5-9-5 9-5Z" stroke={color} strokeWidth="1.9" strokeLinejoin="round" />
      <path d="m4.2 12.4 7.8 4.3 7.8-4.3M4.2 16.4l7.8 4.3 7.8-4.3" stroke={color} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function DropIcon({ size = 20, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 3s6.5 6.9 6.5 11.3a6.5 6.5 0 1 1-13 0C5.5 9.9 12 3 12 3Z" stroke={color} strokeWidth="1.9" strokeLinejoin="round" />
      <path d="M9 14.5a3 3 0 0 0 2.5 3" stroke={color} strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}

export function ThermoIcon({ size = 20, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M10 4a2.5 2.5 0 0 1 5 0v9.3a4.5 4.5 0 1 1-5 0V4Z" stroke={color} strokeWidth="1.9" strokeLinejoin="round" />
      <circle cx="12.5" cy="17" r="1.8" fill={color} />
      <path d="M12.5 15V8" stroke={color} strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}

export function GutterIcon({ size = 20, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M3 5h18M4.5 5v3a3.5 3.5 0 0 0 7 0V5" stroke={color} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15 12v3M15 18.5v.5M18.5 10v3M18.5 16.5v.5" stroke={color} strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}

/* ---- grayscale partner logo marks (logoipsum-style placeholders) ---- */

const g = '#a6acb6';

export function LogoIpsum1() {
  return (
    <svg width="128" height="30" viewBox="0 0 128 30" aria-hidden="true">
      <g fill="none" stroke={g} strokeWidth="2">
        <circle cx="15" cy="15" r="10" />
        <circle cx="15" cy="15" r="5.5" />
        <path d="M15 5a10 10 0 0 1 8 4" strokeWidth="3.4" />
      </g>
      <text x="33" y="20.5" fontFamily="Arial, sans-serif" fontSize="14.5" fontWeight="500" fill={g}>logoipsum</text>
    </svg>
  );
}

export function LogoIpsum2() {
  return (
    <svg width="132" height="30" viewBox="0 0 132 30" aria-hidden="true">
      <g fill={g}>
        <circle cx="10" cy="10" r="5" />
        <circle cx="21" cy="10" r="5" />
        <circle cx="10" cy="21" r="5" />
        <circle cx="21" cy="21" r="5" />
      </g>
      <text x="36" y="20.5" fontFamily="Arial, sans-serif" fontSize="15" fontWeight="600" fill={g}>logoipsum</text>
      <circle cx="126" cy="9" r="2.4" fill="none" stroke={g} strokeWidth="1.6" />
    </svg>
  );
}

export function LogoIpsum3() {
  return (
    <svg width="130" height="30" viewBox="0 0 130 30" aria-hidden="true">
      <g fill={g}>
        <path d="M15 3l2.6 7.4L25 8l-5 5.9 6.4 4.2-7.7.6.9 7.7-4.6-6.2-4.6 6.2.9-7.7-7.7-.6L9.9 13.9 5 8l7.4 2.4L15 3z" />
      </g>
      <text x="31" y="20.5" fontFamily="Arial, sans-serif" fontSize="15" fontWeight="700" fill={g}>Logoipsum</text>
    </svg>
  );
}

export function LogoIpsum4() {
  return (
    <svg width="126" height="30" viewBox="0 0 126 30" aria-hidden="true">
      <g fill={g}>
        <rect x="6" y="6" width="4" height="18" rx="2" />
        <rect x="13" y="10" width="4" height="14" rx="2" />
        <rect x="20" y="4" width="4" height="20" rx="2" />
      </g>
      <text x="32" y="20" fontFamily="Arial, sans-serif" fontSize="12.5" fontWeight="600" letterSpacing="1.5" fill={g}>LOGOIPSUM</text>
    </svg>
  );
}

export function LogoIpsum5() {
  return (
    <svg width="124" height="30" viewBox="0 0 124 30" aria-hidden="true">
      <g stroke={g} strokeWidth="3" strokeLinecap="round">
        <path d="M6 22 20 8" />
        <path d="M12 24 24 12" />
        <path d="M6 12l6-6" />
      </g>
      <text x="32" y="20.5" fontFamily="Arial, sans-serif" fontSize="15" fontWeight="600" fill={g}>Logoipsum</text>
    </svg>
  );
}

/* ---- soul pass: Google-authentic review glyphs + utility icons ---- */

export function GoogleG({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

export function VerifiedIcon({ size = 14, color = '#4285F4' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path fill={color} d="M12 1.5 14.8 4l3.7-.4 1 3.6 3.2 1.9-1.5 3.4 1.5 3.4-3.2 1.9-1 3.6-3.7-.4L12 23.5 9.2 21l-3.7.4-1-3.6-3.2-1.9L2.8 12.5 1.3 9.1l3.2-1.9 1-3.6 3.7.4z" />
      <path fill="#fff" d="m10.6 14.8-2.4-2.4-1.4 1.4 3.8 3.8 6.6-6.6-1.4-1.4z" />
    </svg>
  );
}

export function MailIcon({ size = 14, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" aria-hidden="true">
      <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
      <path d="m3.5 6.5 8.5 6.5 8.5-6.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ClockIcon({ size = 14, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" />
      <path d="M12 6.8V12l3.4 2.1" strokeLinecap="round" />
    </svg>
  );
}
