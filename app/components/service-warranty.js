import './service-warranty.css';

const coatingFailures = 'peeling, flaking, blistering, or other coating failures caused by normal environmental conditions';

const coverage = {
  'aluminum-painting': ['Warranty for aluminum siding', '10 years', 'Qualifying painted aluminum siding has a 10-year warranty against ' + coatingFailures + '.'],
  'vinyl-siding-painting': ['Warranty for vinyl siding', '10 years', 'Qualifying painted vinyl siding has a 10-year warranty against ' + coatingFailures + '.'],
  'wood-siding-painting': ['Warranty for wood siding', '5 years', 'Qualifying painted wood siding has 5-year warranty coverage against peeling.'],
  'brick-painting': ['Warranty for brick painting', '5 years', 'Qualifying painted brick and masonry have 5-year warranty coverage against peeling.'],
  'exterior-stucco-painting': ['Warranty for stucco painting', '5 years', 'Qualifying painted stucco has 5-year warranty coverage against peeling.'],
  'cabinet-painting': ['Warranty for cabinet painting', '5 years', 'Cabinet painting has a 5-year warranty.'],
  'siding-painting': ['Warranty for siding painting', '5 or 10 years', 'Qualifying painted vinyl and aluminum siding have 10-year warranty coverage against ' + coatingFailures + '. Qualifying painted wood, masonry, stucco and cement-board siding have 5-year coverage against peeling.'],
  'window-painting': ['Warranty for exterior window painting', '5 or 10 years', 'Qualifying painted aluminum window frames have 10-year warranty coverage. Eligible window surrounds can fall under the 5- or 10-year terms, depending on their material. Vinyl window frames are excluded from the 10-year coverage.'],
  'eavestrough-fascia-painting': ['Warranty for soffits, fascia and eavestroughs', '5 or 10 years', 'Qualifying painted eavestroughs and downspouts are listed under the 10-year warranty. Soffits and fascia can fall under the 5- or 10-year terms, depending on their material. Qualifying painted wood soffits are listed under the 5-year warranty.'],
  'door-painting': ['Warranty for door painting', '5 or 10 years', 'Qualifying painted solid exterior doors, garage doors and door trim may have 5- or 10-year coverage, depending on the material and the work listed in your warranty document.'],
  'commercial-painting': ['Warranty for commercial painting', 'Varies by surface', 'Coverage depends on the surfaces painted and the terms of your individual warranty document.'],
  exterior: ['Warranty for exterior painting', 'Varies by surface', 'Qualifying exterior surfaces have different coverage periods. See the full warranty for eligible surfaces and exclusions.'],
  interior: ['Warranty for interior painting', 'See your warranty', 'Review the warranty for the specific interior service you’re booking. Your final invoice or warranty document identifies any coverage that applies to the surfaces in your project.'],
};

const standard = ['Painting warranty', 'See your warranty', 'Check your final invoice or warranty document to see what coverage applies to the surfaces painted for your job.'];

export default function ServiceWarranty({ service, hub = false }) {
  const [title, term, summary] = coverage[service] || standard;
  return (
    <section className="service-warranty" aria-labelledby="service-warranty-title">
      <div className={(hub ? "ah-container" : "vp-container") + " service-warranty-grid"}>
        <div>
          <svg viewBox="0 0 40 44" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 3c-5 3-10 5-16 6v10c0 9 5 16 16 22 11-6 16-13 16-22V9c-6-1-11-3-16-6Z" />
            <path d="m13 21 5 5 10-11" />
          </svg>
          <h2 id="service-warranty-title">{title}</h2>
          <p>{summary}</p>
          <a href="/warranty">View full warranty and exclusions <span aria-hidden="true">→</span></a>
        </div>
        <div className="service-warranty-card">
          <strong className="service-warranty-term">{term}</strong>
          <h3>Warranty coverage</h3>
          <p>Your final invoice or warranty document lists the coverage for your job.</p>
          <p>Coverage begins after full payment.</p>
        </div>
      </div>
    </section>
  );
}
