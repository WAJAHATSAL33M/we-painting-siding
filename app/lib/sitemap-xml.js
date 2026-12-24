// Shared sitemap helpers: per-path lastmod dates and an XML sitemap response builder.
// Lastmod basis (24 Dec 2026): git commit dates of each route's source/content files.
// Default reflects the 23-24 Dec 2026 site-wide copy/headings/metadata refresh
// (commits dd98555..0f68338); policy pages unchanged since 22 Nov 2026. Blog posts
// use their own `updated` field from the blog store (see app/sitemap.js).
const ORIGIN = 'https://wepaintsiding.com';
export const LASTMOD_DEFAULT = '2026-12-24';
export const LASTMOD_BY_PATH = {
  '/privacy-policy': '2026-11-22',
  '/cookies-policy': '2026-11-22',
  '/disclaimer': '2026-11-22',
  '/terms-and-conditions': '2026-11-22',
  '/accessibility': '2026-11-22',
};
export function lastmodFor(path, fallback) {
  return LASTMOD_BY_PATH[path] || fallback || LASTMOD_DEFAULT;
}
export function sitemapXmlResponse(urls) {
  const body =
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls
      .map(
        (u) =>
          `  <url><loc>${ORIGIN}${u.path}</loc><lastmod>${u.lastmod || LASTMOD_DEFAULT}</lastmod></url>`,
      )
      .join('\n') +
    '\n</urlset>';
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
