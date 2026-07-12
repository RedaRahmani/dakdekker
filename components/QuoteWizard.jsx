'use client';

import { useState } from 'react';
import { ArrowUpRight, PhoneIcon, CheckIcon } from './icons.jsx';
import { site } from '../src/data/site';

/**
 * 5-staps offerte-wizard (blueprint §7): (1) type werk, (2) daktype +
 * oppervlakte, (3) urgentie, (4) foto's (optioneel), (5) contact.
 * Nooit een 8-velden-muur; contact als laatste stap.
 */

const WORK_TYPES = [
  { id: 'daklekkage', label: 'Daklekkage of reparatie', hint: 'Lekkage, stormschade, kapotte pannen' },
  { id: 'dak-vervangen', label: 'Dak vervangen of renoveren', hint: 'Nieuw pannendak of plat dak' },
  { id: 'dakisolatie', label: 'Dakisolatie', hint: 'Isoleren, eventueel met subsidie' },
  { id: 'dakgoot', label: 'Dakgoot of zinkwerk', hint: 'Goten, afvoeren, loodwerk' },
  { id: 'anders', label: 'Iets anders', hint: 'Dakkapel, inspectie, onderhoud…' },
];

const ROOF_TYPES = [
  { id: 'hellend', label: 'Hellend dak', hint: 'Met dakpannen of shingles' },
  { id: 'plat', label: 'Plat dak', hint: 'Bitumen, EPDM of grind' },
  { id: 'beide', label: 'Beide / weet ik niet', hint: 'Wij kijken mee tijdens de inspectie' },
];

const URGENCIES = [
  { id: 'spoed', label: 'Spoed — binnen 24 uur', hint: 'Actieve lekkage of stormschade' },
  { id: 'week', label: 'Deze week', hint: 'Snel, maar geen noodgeval' },
  { id: 'maand', label: 'Binnen een maand', hint: 'Gepland onderhoud' },
  { id: 'orienterend', label: 'Oriënterend', hint: 'Ik vergelijk prijzen en opties' },
];

const TOTAL_STEPS = 5;

export default function QuoteWizard({ prefillCity = '', source = 'offerte' }) {
  const [step, setStep] = useState(1);
  const [status, setStatus] = useState('idle'); // idle | sending | done | error
  const [data, setData] = useState({
    werk: '',
    daktype: '',
    oppervlakte: '',
    urgentie: '',
    fotos: [],
    naam: '',
    telefoon: '',
    email: '',
    postcode: '',
    plaats: prefillCity,
    toelichting: '',
  });

  const set = (key) => (value) => setData((d) => ({ ...d, [key]: value }));
  const canNext =
    (step === 1 && data.werk) ||
    (step === 2 && data.daktype) ||
    (step === 3 && data.urgentie) ||
    step === 4;
  const canSubmit = data.naam.trim() && data.telefoon.trim() && data.postcode.trim();

  async function submit(e) {
    e.preventDefault();
    if (!canSubmit || status === 'sending') return;
    setStatus('sending');
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'offerte-wizard', source, ...data, fotos: data.fotos.map((f) => f.name) }),
      });
      if (!res.ok) throw new Error('lead-failed');
      setStatus('done');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'done') {
    return (
      <div className="panel form-success" role="status">
        <span className="fs-ico"><CheckIcon size={26} /></span>
        <h3>Aanvraag ontvangen — {site.callbackPromise.toLowerCase()}</h3>
        <p>
          Bedankt, {data.naam.split(' ')[0]}. Een dakdekker van Roofora belt u op{' '}
          <b>{data.telefoon}</b> om de situatie door te nemen en de gratis
          dakinspectie in te plannen. Tijdens werkdagen bellen wij binnen 15 minuten.
        </p>
      </div>
    );
  }

  return (
    <form className="panel" onSubmit={submit} aria-label="Offerte aanvragen in 5 stappen">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
        <span className="wiz-step-label">Stap {step} van {TOTAL_STEPS}</span>
        <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink-2)' }}>± 2 minuten</span>
      </div>
      <div className="progress" aria-hidden="true">
        <i style={{ width: `${(step / TOTAL_STEPS) * 100}%` }} />
      </div>

      {step === 1 && (
        <fieldset style={{ border: 0 }}>
          <legend className="wiz-q">Waar kunnen wij u mee helpen?</legend>
          <div className="choice-grid">
            {WORK_TYPES.map((w) => (
              <button
                type="button"
                key={w.id}
                className={`choice${data.werk === w.id ? ' is-active' : ''}`}
                onClick={() => { set('werk')(w.id); setStep(2); }}
              >
                <span className="choice-dot" aria-hidden="true" />
                <span>{w.label}<small>{w.hint}</small></span>
              </button>
            ))}
          </div>
        </fieldset>
      )}

      {step === 2 && (
        <fieldset style={{ border: 0 }}>
          <legend className="wiz-q">Wat voor dak heeft u?</legend>
          <div className="choice-grid">
            {ROOF_TYPES.map((r) => (
              <button
                type="button"
                key={r.id}
                className={`choice${data.daktype === r.id ? ' is-active' : ''}`}
                onClick={() => set('daktype')(r.id)}
              >
                <span className="choice-dot" aria-hidden="true" />
                <span>{r.label}<small>{r.hint}</small></span>
              </button>
            ))}
          </div>
          <div className="field" style={{ marginTop: 18 }}>
            <label htmlFor="wiz-m2">Oppervlakte in m² <span className="hint">(schatting is prima — mag ook leeg)</span></label>
            <input
              id="wiz-m2"
              className="input"
              type="number"
              min="1"
              max="2000"
              inputMode="numeric"
              placeholder="Bijv. 60"
              value={data.oppervlakte}
              onChange={(e) => set('oppervlakte')(e.target.value)}
            />
          </div>
        </fieldset>
      )}

      {step === 3 && (
        <fieldset style={{ border: 0 }}>
          <legend className="wiz-q">Hoe snel moet het gebeuren?</legend>
          <div className="choice-grid">
            {URGENCIES.map((u) => (
              <button
                type="button"
                key={u.id}
                className={`choice${data.urgentie === u.id ? ' is-active' : ''}`}
                onClick={() => set('urgentie')(u.id)}
              >
                <span className="choice-dot" aria-hidden="true" />
                <span>{u.label}<small>{u.hint}</small></span>
              </button>
            ))}
          </div>
          {data.urgentie === 'spoed' && (
            <div className="answer-box" style={{ marginTop: 18, borderLeftColor: 'var(--spoed)' }}>
              <p>
                <b>Acute lekkage?</b> Bellen is sneller dan dit formulier:{' '}
                <a href={site.phoneHref} style={{ color: 'var(--spoed)', fontWeight: 700 }}>
                  {site.phone}
                </a>{' '}
                — 24/7 direct een dakdekker aan de lijn.
              </p>
            </div>
          )}
        </fieldset>
      )}

      {step === 4 && (
        <fieldset style={{ border: 0 }}>
          <legend className="wiz-q">Heeft u foto’s van het dak of de schade? <span style={{ fontWeight: 500, fontSize: 15, color: 'var(--ink-2)' }}>(optioneel)</span></legend>
          <label className="upload-box">
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={(e) => set('fotos')(Array.from(e.target.files ?? []))}
            />
            {data.fotos.length > 0 ? (
              <span><b>{data.fotos.length} foto{data.fotos.length > 1 ? '’s' : ''} geselecteerd</b> — klik om te wijzigen</span>
            ) : (
              <span><b>Kies foto’s</b> of sleep ze hierheen.<br />Met foto’s kunnen wij vooraf al een betere inschatting maken.</span>
            )}
          </label>
        </fieldset>
      )}

      {step === 5 && (
        <fieldset style={{ border: 0 }}>
          <legend className="wiz-q">Waar mogen wij de prijsindicatie naartoe sturen?</legend>
          <div className="form-row">
            <div className="field">
              <label htmlFor="wiz-naam">Naam</label>
              <input id="wiz-naam" className="input" autoComplete="name" placeholder="Uw naam" value={data.naam} onChange={(e) => set('naam')(e.target.value)} required />
            </div>
            <div className="field">
              <label htmlFor="wiz-tel">Telefoonnummer</label>
              <input id="wiz-tel" className="input" type="tel" autoComplete="tel" placeholder="06 - 12 34 56 78" value={data.telefoon} onChange={(e) => set('telefoon')(e.target.value)} required />
            </div>
          </div>
          <div className="form-row">
            <div className="field">
              <label htmlFor="wiz-postcode">Postcode + huisnummer</label>
              <input id="wiz-postcode" className="input" autoComplete="postal-code" placeholder="1031 HH 88" value={data.postcode} onChange={(e) => set('postcode')(e.target.value)} required />
            </div>
            <div className="field">
              <label htmlFor="wiz-plaats">Plaats</label>
              <input id="wiz-plaats" className="input" autoComplete="address-level2" placeholder="Bijv. Amsterdam" value={data.plaats} onChange={(e) => set('plaats')(e.target.value)} />
            </div>
          </div>
          <div className="field">
            <label htmlFor="wiz-email">E-mailadres <span className="hint">(voor de schriftelijke prijsindicatie)</span></label>
            <input id="wiz-email" className="input" type="email" autoComplete="email" placeholder="naam@voorbeeld.nl" value={data.email} onChange={(e) => set('email')(e.target.value)} />
          </div>
          {status === 'error' && (
            <p role="alert" style={{ color: 'var(--spoed)', fontSize: 14, fontWeight: 600, marginBottom: 6 }}>
              Versturen is niet gelukt. Probeer het opnieuw of bel ons op {site.phone}.
            </p>
          )}
        </fieldset>
      )}

      <div className="wiz-nav">
        {step > 1 ? (
          <button type="button" className="btn-back" onClick={() => setStep(step - 1)}>← Vorige</button>
        ) : <span />}
        {step < TOTAL_STEPS ? (
          <button
            type="button"
            className="btn btn-dark"
            disabled={!canNext}
            style={!canNext ? { opacity: 0.45, cursor: 'not-allowed' } : undefined}
            onClick={() => canNext && setStep(step + 1)}
          >
            Volgende
            <span className="btn-orb"><ArrowUpRight size={13} /></span>
          </button>
        ) : (
          <button
            type="submit"
            className="btn btn-plan btn-lg"
            disabled={!canSubmit || status === 'sending'}
            style={!canSubmit ? { opacity: 0.45, cursor: 'not-allowed' } : undefined}
          >
            {status === 'sending' ? 'Versturen…' : 'Vraag gratis prijsindicatie aan'}
            <span className="btn-orb"><ArrowUpRight size={13} /></span>
          </button>
        )}
      </div>

      <p style={{ marginTop: 16, fontSize: 12.5, color: 'var(--ink-2)', fontWeight: 500, display: 'flex', alignItems: 'center', gap: 7 }}>
        <PhoneIcon size={13} /> {site.callbackPromise} · vrijblijvend · geen aanbetaling
      </p>
    </form>
  );
}
