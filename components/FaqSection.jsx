import JsonLd from './JsonLd.jsx';

/**
 * FAQ accordion (native <details> — zero JS, SEO-vriendelijk) + FAQPage
 * JSON-LD. `featured` FAQs elders op de pagina als question-H2 gerenderd?
 * Geef ze mee via `schemaOnlyFaqs` zodat ze wél in het schema komen.
 */
export default function FaqSection({ faqs, title = 'Veelgestelde vragen', schemaOnlyFaqs = [] }) {
  const allFaqs = [...schemaOnlyFaqs, ...faqs];
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: allFaqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <section aria-label={title}>
      <JsonLd data={schema} />
      {title && <h2 style={{ fontSize: 'clamp(22px, 2.4vw, 30px)', fontWeight: 700, letterSpacing: '-0.01em', marginBottom: 18 }}>{title}</h2>}
      <div className="faq">
        {faqs.map((f) => (
          <details key={f.q}>
            <summary>
              {f.q}
              <span className="faq-plus" aria-hidden="true">+</span>
            </summary>
            <p className="faq-a">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

/** Question-H2 + direct 40–60 word answer (AI-citation pattern, blueprint §5). */
export function QaBlock({ faq }) {
  return (
    <div className="qa-block">
      <h2>{faq.q}</h2>
      <p>{faq.a}</p>
    </div>
  );
}
