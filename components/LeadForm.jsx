'use client';

import { useState } from 'react';
import { PhoneIcon, CheckIcon } from './icons.jsx';
import { site } from '../src/data/site';

/**
 * Lead-capture form card (blueprint §7: speed-to-lead). Posts to
 * /api/lead; success state repeats the 15-minute callback promise.
 * Inline validation, no native-form pitfalls (controlled submit).
 */
const init = { naam: '', email: '', telefoon: '', postcode: '', huisnummer: '', bericht: '' };

export default function LeadForm() {
  const [v, setV] = useState(init);
  const [errs, setErrs] = useState({});
  const [state, setState] = useState('idle'); // idle | busy | done | fail

  const set = (k) => (e) => {
    setV({ ...v, [k]: e.target.value });
    if (errs[k]) setErrs({ ...errs, [k]: null });
  };

  const validate = () => {
    const e = {};
    if (v.naam.trim().length < 2) e.naam = 'Vul uw naam in';
    if (!/^[\d\s+()-]{8,}$/.test(v.telefoon.trim())) e.telefoon = 'Vul een geldig telefoonnummer in';
    if (v.email && !/^\S+@\S+\.\S+$/.test(v.email.trim())) e.email = 'Dit e-mailadres klopt niet';
    if (v.postcode && !/^\d{4}\s?[a-zA-Z]{2}$/.test(v.postcode.trim())) e.postcode = 'Bijv. 1031 HH';
    return e;
  };

  const submit = async (e) => {
    e.preventDefault();
    const found = validate();
    setErrs(found);
    if (Object.keys(found).length) return;
    setState('busy');
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ ...v, bron: 'homepage-offerteband' }),
      });
      setState(res.ok ? 'done' : 'fail');
    } catch {
      setState('fail');
    }
  };

  if (state === 'done') {
    return (
      <div className="lead-card" role="status">
        <div className="lead-success">
          <span className="lead-success-ico"><CheckIcon size={26} color="#1faa53" /></span>
          <h3>Aanvraag ontvangen!</h3>
          <p>
            <b>{site.callbackPromise}</b> tijdens kantooruren
            (ma–za 07:00–19:00). Spoed? Bel ons direct op{' '}
            <a href={site.phoneHref}>{site.phone}</a>.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form className="lead-card" onSubmit={submit} noValidate>
      <div className="lead-card-strip">
        <span>Liever direct contact?</span>
        <a href={site.phoneHref}><PhoneIcon size={14} /> Bel {site.phone}</a>
      </div>
      <div className="lead-fields">
        <div className="form-row">
          <div className="field">
            <label htmlFor="lf-naam">Naam *</label>
            <input suppressHydrationWarning id="lf-naam" className="input" autoComplete="name" value={v.naam} onChange={set('naam')} aria-invalid={!!errs.naam} />
            {errs.naam && <span className="field-err">{errs.naam}</span>}
          </div>
          <div className="field">
            <label htmlFor="lf-tel">Telefoon *</label>
            <input suppressHydrationWarning id="lf-tel" className="input" type="tel" autoComplete="tel" value={v.telefoon} onChange={set('telefoon')} aria-invalid={!!errs.telefoon} />
            {errs.telefoon && <span className="field-err">{errs.telefoon}</span>}
          </div>
        </div>
        <div className="field">
          <label htmlFor="lf-mail">E-mail</label>
          <input suppressHydrationWarning id="lf-mail" className="input" type="email" autoComplete="email" value={v.email} onChange={set('email')} aria-invalid={!!errs.email} />
          {errs.email && <span className="field-err">{errs.email}</span>}
        </div>
        <div className="form-row">
          <div className="field">
            <label htmlFor="lf-pc">Postcode</label>
            <input suppressHydrationWarning id="lf-pc" className="input" autoComplete="postal-code" placeholder="1031 HH" value={v.postcode} onChange={set('postcode')} aria-invalid={!!errs.postcode} />
            {errs.postcode && <span className="field-err">{errs.postcode}</span>}
          </div>
          <div className="field">
            <label htmlFor="lf-nr">Huisnummer</label>
            <input suppressHydrationWarning id="lf-nr" className="input" value={v.huisnummer} onChange={set('huisnummer')} />
          </div>
        </div>
        <div className="field">
          <label htmlFor="lf-msg">Waar kunnen we u mee helpen?</label>
          <textarea suppressHydrationWarning id="lf-msg" className="input" rows={3} value={v.bericht} onChange={set('bericht')} placeholder="Bijv. lekkage boven de dakkapel, of: offerte voor nieuw pannendak" />
        </div>
        {state === 'fail' && (
          <p className="field-err" role="alert">
            Versturen lukte niet. Probeer het opnieuw of bel {site.phone}.
          </p>
        )}
        <button suppressHydrationWarning className="btn btn-plan btn-lg btn-block" type="submit" disabled={state === 'busy'}>
          {state === 'busy' ? 'Versturen…' : 'Verzend aanvraag'}
        </button>
        <p className="lead-fine">Vrijblijvend · reactie binnen 15 minuten tijdens kantooruren</p>
      </div>
    </form>
  );
}
