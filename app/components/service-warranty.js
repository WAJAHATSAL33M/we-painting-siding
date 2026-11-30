import './service-warranty.css';

export default function ServiceWarranty() {
  return (
    <section className="service-warranty" aria-labelledby="service-warranty-title">
      <div className="vp-container service-warranty-grid">
        <div>
          <svg viewBox="0 0 40 44" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 3c-5 3-10 5-16 6v10c0 9 5 16 16 22 11-6 16-13 16-22V9c-6-1-11-3-16-6Z" />
            <path d="m13 21 5 5 10-11" />
          </svg>
          <h2 id="service-warranty-title">Warranty for aluminum siding</h2>
          <p>Qualifying painted aluminum siding has a 10-year warranty against peeling, flaking, blistering, or other coating failures caused by normal environmental conditions.</p>
          <a href="/warranty">View full warranty and exclusions <span aria-hidden="true">→</span></a>
        </div>
        <div className="service-warranty-card">
          <strong className="service-warranty-term">10 years</strong>
          <h3>Warranty coverage</h3>
          <p>Your final invoice or warranty document lists the coverage for your job.</p>
          <p>Coverage begins after full payment.</p>
        </div>
      </div>
    </section>
  );
}
