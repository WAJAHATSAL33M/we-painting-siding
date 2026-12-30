import {withPageSeo} from '../../lib/page-seo';
import {heroBanner} from '../../lib/hero-banner';
import {blogHero} from '../../lib/blog-hero';
import { notFound } from 'next/navigation';
import { ArticleSchema } from '../../components/seo-jsonld';
import { SiteHeader, SiteFooter } from '../../components/site-chrome';
import { termSlug } from '../../lib/blog-taxonomy';
import { wpsStore } from '../../lib/wps-store';
import { publicPost, allPublishedPosts, isInteriorGuide } from '../../lib/public-blog';
import { readingTime } from '../shared';
import '../../approved-homepage.css';
import './article.css';
import ArticleGuide from './article-guide';
import ArticleActions from './article-actions';

export const dynamic = 'force-dynamic';
// Blog body images: reserve space (width/height) to stop layout shift,
// lazy-load below the fold, serve responsive sizes. Same images/design.
function articleHeadings(html) {
  const items = [];
  const re = /<h2\b([^>]*)>([\s\S]*?)<\/h2>/gi;
  let m;
  while ((m = re.exec(html))) {
    const title = m[2].replace(/<[^>]+>/g, '').trim();
    if (!title) continue;
    const id = /\bid="([^"]+)"/i.exec(m[1])?.[1] || 'article-section-' + (items.length + 1);
    items.push({ id, title });
  }
  return items;
}

function optimizeArticleImages(html) {
  let headingIndex = 0;
  html = html.replace(/<h2\b([^>]*)>/gi, (tag, attrs) => {
    headingIndex += 1;
    return /\bid=/i.test(attrs) ? tag : `<h2 id="article-section-${headingIndex}"${attrs}>`;
  });
  return html.replace(/<img\b[^>]*>/gi, tag => {
    let out = tag;
    const src = /src="([^"]+)"/i.exec(tag)?.[1];
    if (!/\bloading=/i.test(out)) out = out.replace(/<img/i, '<img loading="lazy" decoding="async"');
    if (!/\bwidth=/i.test(out)) out = out.replace(/<img/i, '<img width="1600" height="900"');
    if (src && /^\/(images|blog-media)\//.test(src) && !/\bsrcset=/i.test(out)) {
      const set = [640, 828, 1200].map(w => `/_next/image?url=${encodeURIComponent(src)}&w=${w}&q=75 ${w}w`).join(', ');
      out = out.replace(/<img/i, `<img srcset="${set}" sizes="(max-width: 768px) 100vw, 760px"`);
    }
    return out;
  });
}


export async function generateMetadata({params}){const {slug}=await params;const post=publicPost(slug);return post?withPageSeo('/blog/'+slug,{title:post.seoTitle || post.title, description:post.seoDescription || post.excerpt,alternates:{canonical:'https://wepaintsiding.com/blog/'+slug},openGraph:{type:'article',title:post.seoTitle || post.title,description:post.seoDescription || post.excerpt,url:'https://wepaintsiding.com/blog/'+slug,images:post.image?[{url:'https://wepaintsiding.com'+post.image,alt:post.alt||post.title}]:undefined}}):{}}

export default async function BlogPost({ params }) {
  const { slug } = await params;
  const posts = allPublishedPosts();
  const post = publicPost(slug);
  if (!post) notFound();

  const comments = wpsStore().prepare(
    "SELECT id, name, body FROM blog_comments WHERE post_id = ? AND status = 'approved' ORDER BY id"
  ).all(post.id).map(comment => ({ ...comment }));
  const related = posts.filter(item => item.slug !== slug).slice(0, 3);

  return (
    <div className="approved-site wps-article-page">
      <a className="ah-skip" href="#main-content">Skip to content</a>
      <SiteHeader quoteHref="/contact#quote" />
      <main id="main-content" className="wps-article-main">
        <ArticleSchema post={post} />
        <article>
          <header className="wps-article-hero wps-banner-hero" style={heroBanner(await blogHero(post))}>
            <div className="wps-article-frame wps-blog-hero-layout">
              <div className="wps-article-intro wps-hero-quote-copy">
                <nav className="wps-article-breadcrumb" aria-label="Breadcrumb">
                  <a href="/blog">Blogs</a>
                  {post.category && <>
                    <span aria-hidden="true">/</span>
                    {isInteriorGuide(post) ? <span>{post.category}</span> : <a href={'/blog/category/' + termSlug(post.category)}>{post.category}</a>}
                  </>}
                </nav>
                <h1>{post.title}</h1>
                {post.excerpt && <p className="wps-article-excerpt">{post.excerpt}</p>}
                <p className="wps-article-byline">We Paint Siding <span aria-hidden="true">·</span> {readingTime(post)} min read</p>
              </div>
            </div>
          </header>
          <div className="wps-article-frame wps-article-body">
            <ArticleGuide postSlug={slug} initialItems={post.html ? articleHeadings(post.html) : []} />
            <div className="wps-article-prose" id="article-copy">
              {post.html ? (
                <div dangerouslySetInnerHTML={{ __html: optimizeArticleImages(post.html) }} />
              ) : post.sections?.map((section, index) => (
                <section key={section.title} id={'part-' + (index + 1)}>
                  <h2>{section.title}</h2>
                  {section.paragraphs.map((paragraph, paragraphIndex) => (
                    <p key={paragraphIndex}>{paragraph}</p>
                  ))}
                </section>
              ))}
            </div>
            <div>
              {post.tags?.length > 0 && !isInteriorGuide(post) && (
                <ul className="wps-article-tags" aria-label="Article tags">
                  {post.tags.map(tag => <li key={tag}><a href={'/blog/tag/' + termSlug(tag)}>{tag}</a></li>)}
                </ul>
              )}
              <ArticleActions key={slug} slug={slug} title={post.title} comments={comments} />
            </div>
          </div>
        </article>
        <div className="wps-article-frame wps-article-more">
          {related.length > 0 && (
            <nav className="wps-article-related" aria-labelledby="related-guides">
              <h2 id="related-guides">More exterior painting guides</h2>
              <ul>
                {related.map(item => <li key={item.slug}><a href={'/blog/' + item.slug}>{item.title}</a></li>)}
              </ul>
            </nav>
          )}
          <a className="wps-article-back" href="/blog">← Back to Blogs</a>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
