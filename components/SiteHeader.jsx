'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Chevron, RooforaLogo, PhoneIcon, WhatsAppIcon, MailIcon, ClockIcon, GoogleG, Star, CheckIcon } from './icons.jsx';
import { services } from '../src/data/services';
import { cities } from '../src/data/cities';
import { site, routes } from '../src/data/site';

/**
 * Sticky site header (blueprint §7): logo, nav, click-to-call, WhatsApp,
 * primary CTA. variant="hero" keeps the original transparent look on the
 * homepage hero; the default is the solid sticky bar for all subpages.
 */
export default function SiteHeader({ variant = 'solid' }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  /* compact glass state after scrolling. The hero header is in-flow, so the
     fixed glass bar only engages once the original spot is fully offscreen
     (> 120px) — engaging earlier would make the hero content jump. */
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        setScrolled(window.scrollY > (variant === 'hero' ? 120 : 24));
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, [variant]);

  return (
    <header className={`${variant === 'hero' ? 'sh-hero nav-wrap' : 'sh'}${scrolled ? ' sh-scrolled' : ''}`}>
      {/* slim dark utility bar: premium local business framing.
          Collapses away in the compact scrolled state. */}
      <div className="topbar" aria-label="Contact en openingstijden">
        <div className="container topbar-in">
          <div className="topbar-left">
            <a href={site.phoneHref}><PhoneIcon size={13} /> {site.phone}</a>
            <a className="topbar-mail" href={`mailto:${site.email}`}><MailIcon size={13} /> {site.email}</a>
            <span className="topbar-usp"><CheckIcon size={12} color="#7fd8a1" /> Gratis dakinspectie met fotorapport</span>
          </div>
          <div className="topbar-right">
            <span className="topbar-rating">
              <GoogleG size={13} />
              <Star size={12} />
              <b>{String(site.rating.value).replace('.', ',')}</b>
              <span className="topbar-dim">· {site.rating.count}+ reviews</span>
            </span>
            <span className="topbar-hours"><ClockIcon size={13} /> {site.openingHours}</span>
          </div>
        </div>
      </div>

      <nav className="nav container" aria-label="Hoofdnavigatie">
        <Link className="nav-logo" href="/" aria-label="dakdekker home">
          <RooforaLogo />
        </Link>

        <ul className="nav-links">
          <li className="nav-item">
            <Link href="/diensten">
              Diensten
              <Chevron />
            </Link>
            <div className="nav-drop" role="menu">
              {services.map((s) => (
                <Link key={s.slug} href={routes.service(s.slug)}>{s.name}</Link>
              ))}
              <Link href="/diensten" className="nav-drop-all">Alle diensten →</Link>
            </div>
          </li>
          <li><Link href="/kosten">Kosten</Link></li>
          <li className="nav-item">
            <Link href="/werkgebied">
              Werkgebied
              <Chevron />
            </Link>
            <div className="nav-drop" role="menu">
              {cities.map((c) => (
                <Link key={c.slug} href={routes.city(c.slug)}>Dakdekker {c.name}</Link>
              ))}
              <Link href="/werkgebied" className="nav-drop-all">Heel het werkgebied →</Link>
            </div>
          </li>
          <li><Link href="/projecten">Projecten</Link></li>
          <li><Link href="/over-ons">Over ons</Link></li>
        </ul>

        <div className="nav-right">
          <a className="nav-phone" href={site.phoneHref}>
            <PhoneIcon size={15} />
            {site.phone}
          </a>
          <a
            className="nav-wa"
            href={site.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp ons"
          >
            <WhatsAppIcon size={18} />
          </a>
          <Link className="btn btn-dark nav-cta" href="/offerte">
            Gratis dakinspectie
            <span className="btn-orb"><ArrowUpRight /></span>
          </Link>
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
          <li><Link href="/diensten" onClick={close}>Diensten <Chevron /></Link></li>
          <li><Link href="/kosten" onClick={close}>Kosten & prijzen <Chevron /></Link></li>
          <li><Link href="/werkgebied" onClick={close}>Werkgebied <Chevron /></Link></li>
          <li><Link href="/projecten" onClick={close}>Projecten <Chevron /></Link></li>
          <li><Link href="/over-ons" onClick={close}>Over ons <Chevron /></Link></li>
          <li><Link href="/contact" onClick={close}>Contact <Chevron /></Link></li>
        </ul>
        <a className="nav-menu-phone" href={site.phoneHref}>
          <PhoneIcon size={16} color="#fff" />
          Bel {site.phone}
        </a>
        <Link className="btn btn-dark nav-menu-cta" href="/offerte" onClick={close}>
          Gratis dakinspectie
          <span className="btn-orb"><ArrowUpRight /></span>
        </Link>
      </div>
    </header>
  );
}
