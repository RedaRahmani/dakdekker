import Link from 'next/link';
import SiteHeader from '../components/SiteHeader.jsx';
import HouseHero from '../components/HouseHero.jsx';
import TrustStrip from '../components/TrustStrip.jsx';
import CtaBanner from '../components/CtaBanner.jsx';
import PriceTable from '../components/PriceTable.jsx';
import ReviewsMarquee from '../components/ReviewsMarquee.jsx';
import ServiceAreaMap from '../components/ServiceAreaMap.jsx';
import Certificates from '../components/Certificates.jsx';
import LeadForm from '../components/LeadForm.jsx';
import WorkShowcase from '../components/WorkShowcase.jsx';
import Magnetic from '../components/fx/Magnetic.jsx';
import { ServiceCard } from '../components/cards.jsx';
import {
  ArrowUpRight, Star, PersonSil, CheckIcon,
} from '../components/icons.jsx';
import { services } from '../src/data/services';
import { reviews } from '../src/data/reviews';
import { cities } from '../src/data/cities';
import { site, routes } from '../src/data/site';

export const metadata = {
  title: 'Dakdekker nodig? Erkend & betrouwbaar | Roofora',
  description:
    'Roofora is het erkende dakdekkersbedrijf voor de hele Randstad: binnen 24 uur op locatie, vaste prijzen en ★4,9 op Google. Bel direct of bereken uw prijs.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Dakdekker nodig? Erkend & betrouwbaar | Roofora',
    description:
      'Binnen 24 uur op locatie, vaste prijzen en ★4,9 op Google. Bel direct of bereken uw prijs in 2 minuten.',
    url: site.url,
    type: 'website',
    locale: 'nl_NL',
    siteName: site.name,
  },
};

export default function Home() {
  return (
    <main id="home">
      {/* ================= HERO (sky background + 3D house) ================= */}
      <section className="hero">
        <SiteHeader variant="hero" />

        <div className="hero-body container container-wide">
          {/* frosted glass copy panel */}
          <div className="hero-glass">
            <span className="badge">
              <span className="badge-dot" />
              Erkend & VCA-gecertificeerd dakdekkersbedrijf
            </span>
            <h1 className="hero-title">
              Betrouwbare dakdekkers
              <br />
              voor de hele Randstad.
            </h1>
            <p className="hero-sub">
              Van spoedreparatie tot compleet nieuw dak: eigen vakmensen, vaste
              prijzen en een digitaal fotorapport bij elke klus.
            </p>

            {/* dual CTA (blueprint §7): plan primary + spoed path inline */}
            <div className="hero-dual">
              <Magnetic>
                <Link className="btn btn-plan btn-lg" href="/kosten#calculator">
                  Bereken je prijs in 2 minuten
                  <span className="btn-orb"><ArrowUpRight size={14} /></span>
                </Link>
              </Magnetic>
              <Magnetic>
                <a className="btn btn-call btn-lg" href={site.phoneHref}>
                  <span className="pulse-dot" aria-hidden="true" />
                  Of bel direct: {site.phone}
                </a>
              </Magnetic>
            </div>
            <p className="hero-trust-row">
              <Star size={13} />
              <b>{String(site.rating.value).replace('.', ',')}</b>&nbsp;op Google
              <span className="dot-sep" aria-hidden="true" />
              {site.rating.count}+ reviews
              <span className="dot-sep" aria-hidden="true" />
              Geen aanbetaling
            </p>
          </div>

          {/* the self-assembling house (transparent canvas over the sky) */}
          <div className="hero-anim" aria-hidden="false">
            <HouseHero assemblySeconds={5} cameraDistance={1.08} />

            {/* roof feature markers (appear once the roof is on) */}
            <div className="marker marker-a">
              <span className="marker-dot" />
              <span className="marker-line" />
              <span className="marker-tag">Keramische dakpannen</span>
            </div>
            <span className="marker-dot marker-b" />

            {/* verified reviews pill */}
            <div className="reviews-pill">
              <div className="avatars">
                <span className="avatar av-1"><PersonSil /></span>
                <span className="avatar av-2"><PersonSil /></span>
                <span className="avatar av-3"><PersonSil /></span>
              </div>
              <div className="reviews-text">
                <span className="stars">
                  <Star /><Star /><Star /><Star /><Star />
                  <b>4,9/5</b>
                </span>
                <span className="reviews-sub">Op basis van {site.rating.count}+ Google-reviews</span>
              </div>
            </div>
          </div>

        </div>

        {/* scroll cue: there's more below the fold */}
        <a className="scroll-cue" href="#diensten">
          <span className="scroll-cue-mouse" aria-hidden="true" />
          Ontdek meer
        </a>

        {/* white panel rising into the hero: trust strip above the fold */}
        <div className="logo-panel">
          <div className="logo-row">
            <TrustStrip />
          </div>
        </div>
      </section>

      {/* ================= DIENSTEN ================= */}
      <section className="section section-sand" id="diensten">
        <div className="container">
          <svg className="ghost-roof" aria-hidden="true" viewBox="0 0 320 200">
            <path d="M10 190 V96 L120 22 L230 96 V190" />
            <path d="M176 42 V16 h26 v44" />
            <path d="M246 190 V120 L302 82" />
            <circle className="ghost-spark" cx="120" cy="22" r="5" />
          </svg>
          <div className="section-head section-head-center" data-reveal>
            <span className="badge"><span className="badge-dot" />Onze diensten</span>
            <h2>Alle dakwerkzaamheden, één aanspreekpunt</h2>
            <p>
              Acht specialismen, van acute lekkage tot compleet nieuw dak met isolatie.
              Altijd met vaste prijs vooraf en garantie op het werk.
            </p>
          </div>
          <div className="grid grid-4" data-reveal-group>
            {services.map((s) => <ServiceCard key={s.slug} service={s} data-reveal />)}
          </div>
          <div className="section-foot section-foot-center">
            <Link className="btn btn-ghost" href="/diensten">
              Alle diensten bekijken
              <span className="btn-orb btn-orb-light"><ArrowUpRight color="#1b4b8f" size={13} /></span>
            </Link>
          </div>
        </div>
      </section>

      {/* ================= KOSTEN TEASER (dark, premium) ================= */}
      <section className="section section-dark roofline">
        <div className="container split">
          <span className="ghost-word ghost-on-dark" aria-hidden="true">PRIJZEN</span>
          <div data-reveal>
            <div className="section-head section-head-rule" style={{ marginBottom: 22 }}>
              <span className="badge"><span className="badge-dot" />Transparante prijzen</span>
              <h2>Wij publiceren onze prijzen. Gewoon, vooraf.</h2>
              <p>
                Geen enkele dakdekker in de Randstad laat zijn prijzen zien — wij wel.
                Actuele tarieven per m², gebaseerd op de klussen die wij zelf uitvoeren,
                plus een calculator die uw prijs in 2 minuten berekent.
              </p>
            </div>
            <ul className="usps">
              {[
                'Prijzen per m² voor elk type dakwerk',
                'Echte projectprijzen uit uw regio',
                'Vaste totaalprijs na gratis inspectie',
              ].map((u) => (
                <li key={u}>
                  <span className="usp-check"><CheckIcon size={11} /></span>
                  {u}
                </li>
              ))}
            </ul>
            <div className="hero-ctas">
              <Link className="btn btn-plan" href="/kosten#calculator">
                Bereken je prijs in 2 minuten
                <span className="btn-orb"><ArrowUpRight size={13} /></span>
              </Link>
              <Link className="btn btn-ghost" href="/kosten">
                Alle prijzen bekijken
                <span className="btn-orb btn-orb-light"><ArrowUpRight color="#1b4b8f" size={13} /></span>
              </Link>
            </div>
          </div>
          <div data-reveal>
            <PriceTable
              materialIds={['dakpannen-beton', 'bitumen', 'epdm', 'isolatie-binnen', 'dakgoot-zink']}
              caption="Indicaties incl. btw en arbeid — het volledige overzicht staat op de kostenpagina's."
            />
          </div>
        </div>
      </section>

      {/* ================= ONS WERK (before/after showcase) ================= */}
      <WorkShowcase />

      {/* ================= REVIEWS ================= */}
      <section className="section section-sand" id="reviews">
        <div className="container">
          <ReviewsMarquee reviews={reviews} />
        </div>
      </section>

      {/* ================= WERKGEBIED: live map + city list ================= */}
      <section className="section" id="werkgebied">
        <div className="container">
          <ServiceAreaMap />
          <div className="area-cta" data-reveal>
            <CtaBanner variant="spoed" />
          </div>
        </div>
      </section>

      {/* ================= KEURMERKEN ================= */}
      <Certificates />

      {/* ================= OFFERTE-BAND (conversion close) ================= */}
      <section className="section section-lead roofline" id="offerte-aanvragen">
        <div className="container lead-grid">
          <div className="lead-copy" data-reveal>
            <span className="badge"><span className="badge-dot" />Gratis offerte</span>
            <h2>Vraag een gratis offerte aan</h2>
            <p>
              Vertel ons wat er speelt en we bellen u terug met een eerlijk advies
              en een vaste prijs. Na de gratis dakinspectie ontvangt u een digitaal
              fotorapport, zodat u ziet wat wij zien.
            </p>
            <ul className="lead-ticks">
              <li><span className="lead-tick"><CheckIcon size={12} /></span>{site.callbackPromise}</li>
              <li><span className="lead-tick"><CheckIcon size={12} /></span>Gratis inspectie met digitaal fotorapport</li>
              <li><span className="lead-tick"><CheckIcon size={12} /></span>Geen aanbetaling — u betaalt na oplevering</li>
            </ul>
            <a className="lead-phone" href={site.phoneHref}>
              <span className="pulse-dot" aria-hidden="true" />
              Spoed? Bel {site.phone}
            </a>
          </div>
          <div className="lead-form-wrap" data-reveal="blur">
            <LeadForm />
          </div>
        </div>
      </section>
    </main>
  );
}
