import {heroBanner} from '../lib/hero-banner';
import { PageImageSeo, withPageSeo } from '../lib/page-seo';
import QuoteForm from '../components/quote-form';
import { SiteHeader, SiteFooter } from '../components/site-chrome';
import { ComparisonGallery } from './comparison';
import { ProjectGallery } from './project-gallery';
import { galleryProjects, comparisons, approvedProjects } from '../lib/project-gallery';
import '../approved-homepage.css';
import './work.css';

const baselineMetadata = {
  title: 'Our Work | Before and After Painting | We Paint Siding',
  description: 'Compare before-and-after photos of siding, brick, trim and exterior painting across Ontario.',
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
      <section className="project-intro wps-banner-hero" style={heroBanner(hero.src)}>
        <div className="ah-container project-hero wps-hero-quote-layout wps-hero-quote-work">
          <div className="wps-hero-quote-copy">
            <nav aria-label="Breadcrumb"><a href="/">Home</a> / <span aria-current="page">Our Work</span></nav>
            <h1>Exterior Painting Projects</h1>
            <p>Explore real exterior painting projects and before-and-after transformations on siding, brick, trim and exterior surfaces.</p>
            <div className="project-actions"><a className="ah-button" href="#painting-gallery">Browse Projects ↓</a><a className="ah-button" href="#comparisons">See Before and After ↓</a></div>
          </div>
          <div className="wps-hero-quote-card" id="quote"><QuoteForm kind="service"/></div>
        </div>
      </section>
      <ProjectGallery projects={approvedProjects}/>
      <section className="project-compare-section" id="comparisons" aria-labelledby="project-compare-title">
        <div className="ah-container">
          <h2 id="project-compare-title">Siding and Exterior Painting Before &amp; After</h2>
          <p>Drag the slider or use the arrow keys to see before and after.</p>
          <ComparisonGallery pairs={comparisons}/>
        </div>
      </section>
      <section className="project-cta"><div className="ah-container"><div><h2>Planning Your Exterior Painting Project?</h2><p>Send photos and tell us which siding, trim or other exterior surfaces you want painted.</p></div><a className="ah-button" href="#quote">Request a Free Quote</a></div></section>
    </main>
    <SiteFooter/>
  </div></PageImageSeo>;
}
