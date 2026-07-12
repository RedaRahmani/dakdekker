import PageHero from '../../../components/PageHero.jsx';
import QuoteWizard from '../../../components/QuoteWizard.jsx';
import { PhoneIcon, WhatsAppIcon, PinIcon } from '../../../components/icons.jsx';
import { site } from '../../../src/data/site';

export const metadata = {
  title: 'Contact: bel, app of kom langs | Roofora',
  description:
    'Neem contact op met Roofora: bel 085 - 130 40 45 (spoed 24/7), stuur een WhatsApp met foto of vraag online een gratis dakinspectie aan. Wij bellen binnen 15 minuten.',
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Contact: bel, app of kom langs | Roofora',
    description:
      'Bel, WhatsApp of vraag online een gratis dakinspectie aan. Wij bellen binnen 15 minuten terug.',
    url: `${site.url}/contact`,
    type: 'website',
    locale: 'nl_NL',
    siteName: site.name,
  },
};

export default function ContactPage() {
  return (
    <main>
      <PageHero
        crumbs={[{ label: 'Contact' }]}
        h1="Contact: binnen 15 minuten een dakdekker aan de lijn"
        lead="Bellen is het snelst — zeker bij lekkage. Liever appen of online aanvragen? Ook dan reageren wij tijdens werkdagen binnen 15 minuten."
      />

      <section className="section section-alt">
        <div className="container split">
          <div>
            <div style={{ display: 'grid', gap: 14 }}>
              <a className="card card-link" href={site.phoneHref} style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                <span className="card-ico card-ico-spoed" style={{ marginBottom: 0 }}><PhoneIcon size={19} /></span>
                <span>
                  <h3>Bel {site.phone}</h3>
                  <p style={{ marginTop: 3 }}>Direct een dakdekker aan de lijn · spoed 24/7 bereikbaar</p>
                </span>
              </a>
              <a className="card card-link" href={site.whatsapp} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                <span className="card-ico" style={{ marginBottom: 0, background: '#e7f7ee', color: '#17994f' }}><WhatsAppIcon size={19} color="#17994f" /></span>
                <span>
                  <h3>WhatsApp {site.whatsappDisplay}</h3>
                  <p style={{ marginTop: 3 }}>Stuur direct een foto van uw dak of de schade mee</p>
                </span>
              </a>
              <div className="card" style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                <span className="card-ico" style={{ marginBottom: 0 }}><PinIcon size={19} /></span>
                <span>
                  <h3>{site.address.street}, {site.address.city}</h3>
                  <p style={{ marginTop: 3 }}>
                    {site.address.postalCode} {site.address.city} · {site.openingHours} ·{' '}
                    KvK {site.kvk} · {site.email}
                  </p>
                </span>
              </div>
            </div>

            <div style={{ marginTop: 22 }}>
              {/* Kaart-placeholder: vervang door Google Maps embed van de vestiging */}
              <div className="map-placeholder" role="img" aria-label={`Kaart: ${site.address.street}, ${site.address.city}`}>
                <span><PinIcon size={13} /> {site.address.street}, {site.address.city}</span>
              </div>
            </div>
          </div>

          <aside>
            <QuoteWizard source="contact" />
          </aside>
        </div>
      </section>
    </main>
  );
}
