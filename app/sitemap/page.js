import {heroBanner} from '../lib/hero-banner';
import QuoteForm from '../components/quote-form';
import { exteriorServicePath } from '../data/exterior-service-path';
import PageShell from '../support/page-shell';
import exterior from '../data/exterior-service-links.json';
import locations from '../data/locations.json';
import {exteriorPosts} from '../lib/public-blog';
export const dynamic = 'force-dynamic';
import policies from '../data/support-pages.json';

export const metadata={title:'Sitemap | We Paint Siding',description:'Find services, locations, painting guides and website information.',alternates:{canonical:'https://wepaintsiding.com/sitemap'}};
export default function Sitemap(){const posts=exteriorPosts();const groups=[['Main pages',[['Home','/'],['About Us','/about'],['Our Work','/our-work'],['Blog','/blog'],['Frequently Asked Questions','/faq'],['Warranty','/warranty'],['Contact Us','/contact']]],['Exterior painting',[['All Exterior Services','/exterior-painting'],...exterior.map(p=>[p.title,exteriorServicePath(p.slug)])]],['Our locations',[['Locations Overview','/locations'],...locations.map(p=>[p.name,'/locations/'+p.slug])]],['Painting guides',posts.map(p=>[p.title,'/blog/'+p.slug])],['Website information',policies.map(p=>[p.title,'/'+p.slug])]];return <PageShell quoteHref="#quote"><section className="ed-hero wps-banner-hero" style={heroBanner()}><div className="ah-container"><nav className="ed-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span>Sitemap</span></nav><div className="wps-hero-quote-layout"><div className="ed-intro wps-hero-quote-copy"><p className="inner-section-label">EXPLORE THE WEBSITE</p><h1>Website <em>Sitemap</em></h1><p>Find exterior painting and siding services, Ontario locations, painting guides and website policies in one directory.</p></div><div className="wps-hero-quote-card" id="quote"><QuoteForm kind="service"/></div></div></div></section><section className="ed-section ah-container ed-sitemap"><div className="sitemap-grid">{groups.map(([title,links])=><section key={title}><h2>{title}</h2><ul>{links.map(([label,href])=><li key={href}><a href={href}>{label}</a></li>)}</ul></section>)}</div></section></PageShell>}

