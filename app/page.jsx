import Navbar from '../components/Navbar.jsx';
import HouseHero from '../components/HouseHero.jsx';
import {
  ArrowUpRight, VideoCam, Star, PersonSil,
  LogoIpsum1, LogoIpsum2, LogoIpsum3, LogoIpsum4, LogoIpsum5,
} from '../components/icons.jsx';

export default function Home() {
  return (
    <main id="home">
      {/* ================= HERO (sky background) ================= */}
      <section className="hero">
        <Navbar />

        <div className="hero-body container">
          {/* frosted glass copy panel */}
          <div className="hero-glass">
            <span className="badge">
              <span className="badge-dot" />
              Trusted Roofing Experts
            </span>
            <h1 className="hero-title">
              Smart Roofing for
              <br />
              Modern Homes.
            </h1>
            <p className="hero-sub">
              Our expert roofing services are designed to protect your home
              with quality and precision.
            </p>
            <a className="btn btn-dark hero-cta" href="#quote">
              Get Started Now
              <span className="btn-orb"><ArrowUpRight size={14} /></span>
            </a>
          </div>

          {/* the self-assembling house (transparent canvas over the sky) */}
          <div className="hero-anim" aria-hidden="false">
            <HouseHero assemblySeconds={5} cameraDistance={1.08} />

            {/* roof feature markers (appear once the roof is on) */}
            <div className="marker marker-a">
              <span className="marker-dot" />
              <span className="marker-line" />
              <span className="marker-tag">Boral Steel Roofing</span>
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
                  <b>4.9/5</b>
                </span>
                <span className="reviews-sub">Based on 240 Verified Reviews</span>
              </div>
            </div>
          </div>

          {/* floating AI roof-style card */}
          <aside className="roof-card">
            <div className="roof-card-head">
              <h3>Modern Roof Style</h3>
              <span className="roof-card-time"><VideoCam /> 2:40</span>
            </div>
            <div className="roof-thumbs">
              <span className="thumb thumb-1" />
              <span className="thumb thumb-2" />
              <span className="thumb thumb-3" />
            </div>
            <div className="roof-input" role="textbox" aria-label="Beschrijf de gewenste stijl">
              Upload 3 new roofing materials photos,
              <br />
              videos and describe the vibe.
            </div>
            <div className="roof-chips">
              <span className="chip">Suggest</span>
              <span className="chip">Image</span>
              <span className="chip">Video</span>
              <span className="chip chip-dark">Generate</span>
            </div>
          </aside>
        </div>

        {/* white partner-logos panel rising into the hero */}
        <div className="logo-panel">
          <div className="logo-row">
            <span className="plogo plogo-faded"><LogoIpsum1 /></span>
            <span className="plogo"><LogoIpsum2 /></span>
            <span className="plogo"><LogoIpsum3 /></span>
            <span className="plogo"><LogoIpsum4 /></span>
            <span className="plogo"><LogoIpsum5 /></span>
          </div>
        </div>
      </section>

      {/* ================= NEXT SECTION STUB (Who We Are) ================= */}
      <section className="who" id="about">
        <div className="who-row container">
          <span className="badge badge-light">
            <span className="badge-dot" />
            Who We Are
          </span>
          <a className="btn btn-ghost" href="#about-more">
            Read More
            <span className="btn-orb btn-orb-light"><ArrowUpRight color="#5b5ff0" size={13} /></span>
          </a>
        </div>
      </section>
    </main>
  );
}
