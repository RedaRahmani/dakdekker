'use client';

import { useState } from 'react';
import { ArrowUpRight, Chevron, RooforaLogo } from './icons.jsx';

const LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services', chevron: true },
  { label: 'Areas', href: '#areas', chevron: true },
  { label: 'Projects', href: '#projects' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="nav-wrap">
      <nav className="nav container" aria-label="Hoofdnavigatie">
        <a className="nav-logo" href="#home" aria-label="Roofora home">
          <RooforaLogo />
        </a>

        <ul className="nav-links">
          {LINKS.map((l) => (
            <li key={l.label}>
              <a href={l.href}>
                {l.label}
                {l.chevron && <Chevron />}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-right">
          <a className="btn btn-dark nav-cta" href="#quote">
            Get Free Quote
            <span className="btn-orb"><ArrowUpRight /></span>
          </a>
          <button
            className={`nav-burger${open ? ' is-open' : ''}`}
            aria-label={open ? 'Menu sluiten' : 'Menu openen'}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      <div className="nav-divider container" aria-hidden="true" />

      {/* mobile menu */}
      <div className={`nav-menu${open ? ' is-open' : ''}`}>
        <ul>
          {LINKS.map((l) => (
            <li key={l.label}>
              <a href={l.href} onClick={() => setOpen(false)}>
                {l.label}
                {l.chevron && <Chevron />}
              </a>
            </li>
          ))}
        </ul>
        <a className="btn btn-dark nav-menu-cta" href="#quote" onClick={() => setOpen(false)}>
          Get Free Quote
          <span className="btn-orb"><ArrowUpRight /></span>
        </a>
      </div>
    </header>
  );
}
