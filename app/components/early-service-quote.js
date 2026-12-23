import QuoteForm from './quote-form';

export default function EarlyServiceQuote({ title }) {
  return <section id="quote" className="ah-section ah-quote wps-early-quote" aria-labelledby="early-service-quote-title">
    <div className="ah-container ah-quote-grid">
      <div className="ah-quote-copy">
        <h2 id="early-service-quote-title">Plan Your <em>{title} Project</em></h2>
        <p>Tell us which surfaces you’d like painted and where the property is. We’ll get back to you about a free quote.</p>
      </div>
      <QuoteForm kind="service"/>
    </div>
  </section>;
}
