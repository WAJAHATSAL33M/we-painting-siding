import {withPageSeo} from '../lib/page-seo';
import { exteriorServicePath } from '../data/exterior-service-path';
import PageShell from '../support/page-shell';
import exterior from '../data/exterior-service-links.json';
import locations from '../data/locations.json';
import {allPublishedPosts} from '../lib/public-blog';
export const dynamic = 'force-dynamic';
import policies from '../data/support-pages.json';

export const metadata=withPageSeo('/sitemap',{alternates:{canonical:'https://wepaintsiding.com/sitemap'}});
export default function Sitemap(){const posts=allPublishedPosts();const groups=[['Main pages',[['Home','/'],['About Us','/about'],['Our Work','/our-work'],['Blogs','/blog'],['Frequently Asked Questions','/faq'],['Warranty','/warranty'],['Contact Us','/contact']]],['Exterior painting',[['All Exterior Services','/exterior-painting'],...exterior.map(p=>[p.title,exteriorServicePath(p.slug)])]],['Our locations',[['Locations Overview','/locations'],...locations.map(p=>[p.name,'/locations/'+p.slug])]],['Painting guides',posts.map(p=>[p.title,'/blog/'+p.slug])],['Website information',policies.map(p=>[p.title,'/'+p.slug])]];return <PageShell><section className="ah-container ed-plain-document ed-sitemap"><header className="ed-plain-heading"><h1>Sitemap</h1></header><div className="sitemap-grid">{groups.map(([title,links])=><section key={title}><h2>{title}</h2><ul>{links.map(([label,href])=><li key={href}><a href={href}>{label}</a></li>)}</ul></section>)}</div></section></PageShell>}

