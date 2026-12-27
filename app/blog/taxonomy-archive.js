import {withPageSeo} from '../lib/page-seo';
import {heroBanner} from '../lib/hero-banner';
import {blogCategoryHero} from '../lib/blog-hero';
import QuoteForm from '../components/quote-form';
import { notFound } from 'next/navigation';
import { exteriorPosts } from '../lib/public-blog';
import { blogTerms } from '../lib/blog-taxonomy';
import PageShell, { Breadcrumb } from '../support/page-shell';
import { PostCard } from './shared';

export function archiveMetadata(kind, slug) {
  const term = blogTerms(exteriorPosts(), kind).get(slug);
  if (!term) return { robots: { index: false } };
  const path = '/blog/' + kind + '/' + slug;
  return withPageSeo(path, {
    title: term.label + ' | Exterior Painting Guides',
    description: 'Browse We Paint Siding exterior painting guides about ' + term.label.toLowerCase() + '.',
    alternates: { canonical: 'https://wepaintsiding.com' + path },
  });
}

const categoryHeadings = {
  "exterior-painting": "Exterior Painting Guides",
  "project-planning": "Exterior Painting Project Planning",
  "preparation": "Exterior Paint Preparation Guides",
  "colour-ideas": "Exterior Paint Colour Ideas",
  "colours-finishes": "Exterior Paint Colours and Finishes",
  "maintenance": "Exterior Paint Maintenance Guides",
};

export default function TaxonomyArchive({ kind, slug }) {
  const term = blogTerms(exteriorPosts(), kind).get(slug);
  if (!term) notFound();
  return <PageShell quoteHref="#quote">
    <section className="ed-hero wps-banner-hero" style={heroBanner(blogCategoryHero(term.label))}><div className="ah-container">
      <Breadcrumb title={term.label} blog/>
      <div className="wps-hero-quote-layout"><div className="ed-intro wps-hero-quote-copy"><h1>{kind==='category' ? categoryHeadings[slug] || term.label : term.label}</h1></div><div className="wps-hero-quote-card" id="quote"><QuoteForm kind="service"/></div></div>
    </div></section>
    <section className="ed-section ah-container"><div className="blog-grid">
      {term.posts.map(post => <PostCard key={post.id} post={post}/>)}
    </div></section>
  </PageShell>;
}
