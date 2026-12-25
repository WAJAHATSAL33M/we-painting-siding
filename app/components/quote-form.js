'use client';

import { useId, useState } from 'react';
import { submitEnquiry } from '../lib/submit-enquiry';
import { shortQuoteFields } from '../lib/quote-fields';
import './quote-form.css';

export default function QuoteForm({ kind, id, heading = 'Request a Free Quote', city }) {
  const uid = useId();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    setError('');
    setBusy(true);
    try {
      await submitEnquiry(event.currentTarget, kind);
    } catch (error) {
      setError(error.message);
      setBusy(false);
    }
  }

  return <form id={id} className="wps-quote" method="post" onSubmit={submit} aria-labelledby={uid + '-heading'} aria-busy={busy}>
    <div className="wps-quote-heading">
      <h2 id={uid + '-heading'}>{heading}</h2>
      <p>Tell us about your painting project. All fields are required.</p>
    </div>
    <div className="wps-quote-grid">
      <label className="wps-quote-wide">Full name
        <input name="Full Name" autoComplete="name" placeholder="Your full name" required maxLength={shortQuoteFields['Full Name']}/>
      </label>
      <label>Email address
        <input name="Email Address" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={shortQuoteFields['Email Address']}/>
      </label>
      <label>Phone number
        <input name="Phone Number" type="tel" autoComplete="tel" placeholder="(555) 000-0000" required maxLength={shortQuoteFields['Phone Number']}/>
      </label>
      <label className="wps-quote-wide">Project address (with city)
        <input name="Full Address" autoComplete="street-address" placeholder="Street address, city" required maxLength={shortQuoteFields['Full Address']} aria-describedby={city ? uid + '-city' : undefined}/>
        {city && <small id={uid + '-city'}>Include {city} if it’s the project city.</small>}
      </label>
      <label className="wps-quote-wide">Project details
        <textarea name="Project Details" rows={4} placeholder="What would you like us to paint?" required maxLength={shortQuoteFields['Project Details']}/>
      </label>
    </div>
    <input type="hidden" name="formVersion" value="quote-v3"/>
    <input type="text" name="website" hidden tabIndex={-1} autoComplete="off"/>
    {error && <p className="wps-quote-error" role="alert">{error}</p>}
    <button className="ah-button" type="submit" disabled={busy}>{busy ? 'Sending…' : 'Request a Free Quote'}{!busy && <span aria-hidden="true">→</span>}</button>
  </form>;
}
