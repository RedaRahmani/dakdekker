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

export function RooforaLogo({ height = 30 }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
      <svg width={height} height={height} viewBox="0 0 34 34" aria-hidden="true">
        <circle cx="11.5" cy="10.5" r="7.5" fill="#6a6ff2" />
        <circle cx="23.5" cy="12.5" r="7.2" fill="#fff" />
        <circle cx="11.5" cy="23.5" r="7.2" fill="#fff" />
        <circle cx="23.5" cy="23.5" r="7.2" fill="#fff" />
      </svg>
      <span className="logo-word">Roofora</span>
    </span>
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
