'use client';

import { useState } from 'react';
import { ArrowUpRight, CheckIcon } from './icons.jsx';
import { calculatorMaterials, getMaterial, estimateRange, formatEuro } from '../src/data/pricing';
import { site } from '../src/data/site';

/**
 * Interactieve prijscalculator (blueprint §4): daktype → m² → materiaal →
 * postcode → indicatieve bandbreedte, daarna contact voor de volledige
 * prijsindicatie. Bezoekers ruilen gegevens om een prijs te kríjgen.
 */
export default function PriceCalculator({ defaultRoofType = 'hellend', source = 'kosten' }) {
  const [roofType, setRoofType] = useState(defaultRoofType);
  const [materialId, setMaterialId] = useState('');
  const [area, setArea] = useState('');
  const [postcode, setPostcode] = useState('');
  const [contact, setContact] = useState({ naam: '', telefoon: '', email: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | done | error

  const materialOptions = calculatorMaterials[roofType].map((id) => getMaterial(id)).filter(Boolean);
  const material = materialId ? getMaterial(materialId) : undefined;
  const range = material && area ? estimateRange(material.id, Number(area)) : null;

  function pickRoofType(t) {
    setRoofType(t);
    setMaterialId('');
  }

  async function submit(e) {
    e.preventDefault();
    if (!contact.naam.trim() || !contact.telefoon.trim() || status === 'sending') return;
    setStatus('sending');
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'calculator',
          source,
          daktype: roofType,
          materiaal: material?.name,
          oppervlakte: area,
          postcode,
          indicatie: range ? `${formatEuro(range.min)} – ${formatEuro(range.max)}` : null,
          ...contact,
        }),
      });
      if (!res.ok) throw new Error('lead-failed');
      setStatus('done');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'done') {
    return (
      <div className="panel form-success" id="calculator" role="status">
        <span className="fs-ico"><CheckIcon size={26} /></span>
        <h3>Uw prijsindicatie is onderweg</h3>
        <p>
          Bedankt, {contact.naam.split(' ')[0]}. U ontvangt de volledige
          prijsindicatie — inclusief opbouw en bespaartips — en{' '}
          {site.callbackPromise.toLowerCase()} voor een korte toelichting.
        </p>
      </div>
    );
  }

  return (
    <form className="panel" id="calculator" onSubmit={submit} aria-label="Prijscalculator">
      <span className="wiz-step-label">Prijscalculator</span>
      <h3 className="wiz-q" style={{ marginTop: 8 }}>Bereken de prijs voor uw dak in 2 minuten</h3>

      <div className="field">
        <label>Type dak</label>
        <div className="choice-grid">
          <button type="button" className={`choice${roofType === 'hellend' ? ' is-active' : ''}`} onClick={() => pickRoofType('hellend')}>
            <span className="choice-dot" aria-hidden="true" />
            <span>Hellend dak<small>Dakpannen of shingles</small></span>
          </button>
          <button type="button" className={`choice${roofType === 'plat' ? ' is-active' : ''}`} onClick={() => pickRoofType('plat')}>
            <span className="choice-dot" aria-hidden="true" />
            <span>Plat dak<small>Bitumen of EPDM</small></span>
          </button>
        </div>
      </div>

      <div className="form-row">
        <div className="field">
          <label htmlFor="calc-m2">Oppervlakte (m²)</label>
          <input
            id="calc-m2"
            className="input"
            type="number"
            min="1"
            max="2000"
            inputMode="numeric"
            placeholder="Bijv. 60"
            value={area}
            onChange={(e) => setArea(e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="calc-materiaal">Materiaal / werk</label>
          <select
            id="calc-materiaal"
            className="input"
            value={materialId}
            onChange={(e) => setMaterialId(e.target.value)}
          >
            <option value="">Kies een optie…</option>
            {materialOptions.map((m) => (
              <option key={m.id} value={m.id}>{m.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor="calc-postcode">Postcode <span className="hint">(voor de juiste regioplanning)</span></label>
        <input
          id="calc-postcode"
          className="input"
          autoComplete="postal-code"
          placeholder="1031 HH"
          value={postcode}
          onChange={(e) => setPostcode(e.target.value)}
        />
      </div>

      {range && material && (
        <div className="calc-result" aria-live="polite">
          <div className="cr-label">Indicatie voor {area} m² · {material.name}</div>
          <div className="cr-range">{formatEuro(range.min)} – {formatEuro(range.max)}</div>
          <div className="cr-note">
            Inclusief btw en arbeid. Laat uw gegevens achter voor de volledige,
            vrijblijvende prijsindicatie op maat.
          </div>
        </div>
      )}

      {range && (
        <div style={{ marginTop: 18 }}>
          <div className="form-row">
            <div className="field">
              <label htmlFor="calc-naam">Naam</label>
              <input id="calc-naam" className="input" autoComplete="name" placeholder="Uw naam" value={contact.naam} onChange={(e) => setContact({ ...contact, naam: e.target.value })} required />
            </div>
            <div className="field">
              <label htmlFor="calc-tel">Telefoonnummer</label>
              <input id="calc-tel" className="input" type="tel" autoComplete="tel" placeholder="06 - 12 34 56 78" value={contact.telefoon} onChange={(e) => setContact({ ...contact, telefoon: e.target.value })} required />
            </div>
          </div>
          <div className="field">
            <label htmlFor="calc-email">E-mailadres <span className="hint">(daar sturen wij de indicatie naartoe)</span></label>
            <input id="calc-email" className="input" type="email" autoComplete="email" placeholder="naam@voorbeeld.nl" value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} />
          </div>
          {status === 'error' && (
            <p role="alert" style={{ color: 'var(--spoed)', fontSize: 14, fontWeight: 600, marginBottom: 6 }}>
              Versturen is niet gelukt. Probeer het opnieuw of bel ons op {site.phone}.
            </p>
          )}
          <button type="submit" className="btn btn-plan btn-lg btn-block" disabled={status === 'sending'}>
            {status === 'sending' ? 'Versturen…' : 'Ontvang de volledige prijsindicatie'}
            <span className="btn-orb"><ArrowUpRight size={13} /></span>
          </button>
          <p style={{ marginTop: 12, fontSize: 12.5, color: 'var(--ink-2)', fontWeight: 500, textAlign: 'center' }}>
            Vrijblijvend · {site.callbackPromise.toLowerCase()} · geen aanbetaling
          </p>
        </div>
      )}

      {!range && (
        <p style={{ fontSize: 13.5, color: 'var(--ink-2)', fontWeight: 500, marginTop: 4 }}>
          Vul het oppervlak in en kies een materiaal — de indicatie verschijnt direct,
          zonder dat u gegevens hoeft achter te laten.
        </p>
      )}
    </form>
  );
}
