import Image from 'next/image';

/**
 * Keurmerken — a reassurance moment, not a logo dump. Three real
 * certifications, each paired with what the guarantee MEANS for the
 * customer. Editorial split: confident headline left, proof rows right.
 * Logos: /public/images/certs/ (real assets, moved from project root).
 */
const CERTS = [
  {
    src: '/images/certs/tectum.webp',
    name: 'Tectum — voor dakvakmanschap',
    means: 'Onze dakdekkers zijn opgeleid volgens de landelijke vakstandaard voor dakwerk. Geen beunhazen op uw dak.',
    w: 132, h: 88,
  },
  {
    src: '/images/certs/vca.webp',
    name: 'VCA-gecertificeerd',
    means: 'Ieder teamlid werkt aantoonbaar veilig — op hoogte, met steigers én rondom uw woning en tuin.',
    w: 96, h: 54,
  },
  {
    src: '/images/certs/keurmerk-kwaliteitsvakman.webp',
    name: 'Keurmerk Kwaliteitsvakman',
    means: 'Onafhankelijk getoetst op kwaliteit, garantievoorwaarden en klanttevredenheid — elk jaar opnieuw.',
    w: 100, h: 100,
  },
];

export default function Certificates() {
  return (
    <section className="section section-sand certs" id="keurmerken">
      <div className="container certs-grid">
        <div className="certs-copy" data-reveal>
          <span className="badge"><span className="badge-dot" />Keurmerken</span>
          <h2>Erkend, gecertificeerd,<br />verzekerd.</h2>
          <p>
            Iedereen kan zich dakdekker noemen — er bestaat geen beschermde titel.
            Daarom laten wij ons werk en onze mensen elk jaar onafhankelijk toetsen.
            Dit is wat die drie logo&rsquo;s ú garanderen:
          </p>
        </div>
        <ul className="certs-rows" data-reveal-group>
          {CERTS.map((c) => (
            <li className="cert-row" data-reveal key={c.src}>
              <span className="cert-frame roof-corner">
                <Image src={c.src} alt={c.name} width={c.w} height={c.h} loading="lazy" />
              </span>
              <span className="cert-text">
                <b>{c.name}</b>
                <span>{c.means}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
