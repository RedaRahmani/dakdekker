import HouseHero from '../components/HouseHero.jsx';

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <h1>
            Vakwerk op
            <br />
            elk dak.
          </h1>
          <p>Van pannen tot zink — uw dak, gebouwd zoals het hoort.</p>
          <a className="hero-cta" href="#offerte">
            Vraag een offerte aan
          </a>
        </div>
        <div className="hero-canvas">
          <HouseHero />
        </div>
      </section>
    </main>
  );
}
