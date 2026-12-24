import SeoImage from '../components/seo-image';
import { PageImageSeo, withPageSeo } from '../lib/page-seo';
import QuoteForm from '../components/quote-form';
import { SiteHeader, SiteFooter } from '../components/site-chrome';
import { ProjectGallery } from './project-gallery';
import { ComparisonGallery } from './comparison';
import { galleryProjects, comparisons } from '../lib/project-gallery';
import '../approved-homepage.css';
import './work.css';

const baselineMetadata = {
  title: 'Our Work | Painting Project Gallery | We Paint Siding',
  description: 'See completed siding, brick, stucco, trim and commercial painting work from Toronto and surrounding Ontario communities.',
  alternates: { canonical: 'https://wepaintsiding.com/our-work' },
};

export const metadata = withPageSeo('/our-work', baselineMetadata);

export default function WorkPage() {
  const featured = galleryProjects[0];
  const hero = featured.photos[0];
  return <PageImageSeo path="/our-work"><div className="approved-site project-site">
    <a className="ah-skip" href="#main-content">Skip to content</a>
    <SiteHeader quoteHref="#quote"/>
    <main id="main-content">
      <section className="project-intro">
        <div className="ah-container project-hero wps-hero-quote-layout wps-hero-quote-work">
          <div className="wps-hero-quote-copy">
            <nav aria-label="Breadcrumb"><a href="/">Home</a> / <span aria-current="page">Our Work</span></nav>
            <h1>Our Work</h1>
            <p>See how we’ve refreshed siding, brick, trim and commercial buildings across the GTA and surrounding areas.</p>
            <div className="project-actions"><a className="ah-button" href="#painting-gallery">Browse project photos</a><a className="ah-text-link" href="#comparisons">See before and after ↓</a></div>
          </div>
          <div className="wps-hero-quote-card" id="quote"><QuoteForm kind="service"/></div>
          <figure className="wps-hero-quote-media"><SeoImage src={hero.src} width={hero.width} height={hero.height} alt={hero.alt} title={featured.title} fetchPriority="high" decoding="async"/><figcaption>{featured.title} · {featured.location}</figcaption></figure>
        </div>
      </section>
      <ProjectGallery projects={galleryProjects}/>
      <section className="project-compare-section" id="comparisons" aria-labelledby="project-compare-title">
        <div className="ah-container">
          <h2 id="project-compare-title">Before-and-After Painting Projects</h2>
          <p>Drag the slider or use your arrow keys to compare photos of the same property.</p>
          <ComparisonGallery pairs={comparisons}/>
        </div>
      </section>
      <section className="project-cta"><div className="ah-container"><div><h2>Planning an Exterior Repaint?</h2><p>Send photos of your property and tell us what you’d like to change.</p></div><a className="ah-button" href="#quote">Request a Free Quote</a></div></section>
    </main>
    <SiteFooter/>
  </div></PageImageSeo>;
}
