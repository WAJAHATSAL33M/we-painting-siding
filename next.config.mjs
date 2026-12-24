const tagManager = 'https://www.googletagmanager.com';
const measurementEndpoints = [
  tagManager,
  'https://analytics.google.com',
  'https://*.google-analytics.com',
  'https://www.google.com',
  'https://www.google.ca',
  'https://*.g.doubleclick.net',
  'https://www.googleadservices.com',
  'https://pagead2.googlesyndication.com',
].join(' ');

function contentSecurityPolicy(measurementEnabled) {
  return [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' " + tagManager +
      (measurementEnabled ? ' https://www.googleadservices.com https://www.google.com' : ''),
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:" + (measurementEnabled ? ' ' + measurementEndpoints : ''),
    "font-src 'self'",
    "connect-src 'self'" + (measurementEnabled ? ' ' + measurementEndpoints + ' https://ad.doubleclick.net' : ''),
    "frame-src 'self' https://www.google.com" + (measurementEnabled ? ' ' + tagManager : ''),
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "object-src 'none'",
  ].join('; ');
}

export default {
  poweredByHeader: false,
  async redirects() {
    return [
      // Existing redirects (unchanged, 23 Nov 2026)
      { source: '/before-and-after', destination: '/our-work', permanent: true },
      { source: '/exterior-painting/siding-painting', destination: '/siding-painting', permanent: true },
      { source: '/cabinet-painting', destination: '/interior-painting/cabinet-painting', permanent: true },
      { source: "/exterior-painting/spray-painting", destination: "/exterior-painting", permanent: true },
      { source: "/exterior-painting/exterior-window-door-painting", destination: "/exterior-painting/window-painting", permanent: true },
      { source: "/interior-painting/trim-baseboard-painting", destination: "/interior-painting/trim-painting", permanent: true },
      { source: "/interior-painting/interior-door-painting", destination: "/interior-painting/door-painting", permanent: true },
      { source: "/interior-painting/stair-railing-painting", destination: "/interior-painting", permanent: true },
      { source: "/interior-painting/whole-home-painting", destination: "/interior-painting", permanent: true },
      { source: "/interior-painting/commercial-interior-painting", destination: "/interior-painting", permanent: true },
      // P0 fix 24 Nov 2026: was /cabinet-painting/:service -> /cabinet-painting -> /interior-painting/cabinet-painting (2 hops); now direct, one hop
      { source: "/cabinet-painting/:service", destination: "/interior-painting/cabinet-painting", permanent: true },
      { source: "/terms-of-use", destination: "/terms-and-conditions", permanent: true },

      // --- P0: old WordPress URLs (all verified 404 on 23 Nov 2026) ---
      // City roots
      { source: '/mississauga', destination: '/locations/mississauga', permanent: true },
      { source: '/toronto', destination: '/locations/toronto', permanent: true },
      { source: '/north-york', destination: '/locations/north-york', permanent: true },
      { source: '/milton', destination: '/locations/milton', permanent: true },
      { source: '/hamilton', destination: '/locations/hamilton', permanent: true },
      { source: '/burlington', destination: '/locations/burlington', permanent: true },
      { source: '/oakville', destination: '/locations/oakville', permanent: true },
      // No-location cities -> hub (no /locations/brampton or /locations/woodstock page exists)
      { source: '/brampton', destination: '/locations', permanent: true },
      { source: '/woodstock', destination: '/locations', permanent: true },
      // City service pages
      { source: '/oakville/exterior-painting', destination: '/locations/oakville', permanent: true },
      { source: '/burlington/exterior-painting', destination: '/locations/burlington', permanent: true },
      // Old service hub + services (aluminum FIRST - slug changes, see note below)
      { source: '/exterior-painting-services', destination: '/exterior-painting', permanent: true },
      { source: '/exterior-painting-services/aluminum-siding-painting', destination: '/exterior-painting/aluminum-painting', permanent: true },
      { source: '/exterior-painting-services/wood-siding-painting', destination: '/exterior-painting/wood-siding-painting', permanent: true },
      { source: '/exterior-painting-services/brick-painting', destination: '/exterior-painting/brick-painting', permanent: true },
      // Same-slug services under the old hub map to the same service page
      { source: '/exterior-painting-services/vinyl-siding-painting', destination: '/exterior-painting/vinyl-siding-painting', permanent: true },
      { source: '/exterior-painting-services/exterior-stucco-painting', destination: '/exterior-painting/exterior-stucco-painting', permanent: true },
      { source: '/exterior-painting-services/eavestrough-fascia-painting', destination: '/exterior-painting/eavestrough-fascia-painting', permanent: true },
      { source: '/exterior-painting-services/window-painting', destination: '/exterior-painting/window-painting', permanent: true },
      { source: '/exterior-painting-services/door-painting', destination: '/exterior-painting/door-painting', permanent: true },
      { source: '/exterior-painting-services/commercial-painting', destination: '/exterior-painting/commercial-painting', permanent: true },
      // Catch-all for any other old /exterior-painting-services/* slug (24 Dec 2026: was
      // /exterior-painting/:path*, which landed old blog/pagination slugs on 404s; now the hub)
      { source: '/exterior-painting-services/:path*', destination: '/exterior-painting', permanent: true },
      // Other old roots
      { source: '/projects', destination: '/our-work', permanent: true },
      { source: '/kitchen-cabinet-painting', destination: '/interior-painting/cabinet-painting', permanent: true },
      { source: '/exterior-painting/vinyl-siding', destination: '/exterior-painting/vinyl-siding-painting', permanent: true },
      // Deep posts -> nearest service page (no matching new blog post exists)
      { source: '/exterior-painting/vinyl-siding/oakville-painter/mastering-blue-grey-vinyl-siding-paint-in-oakville-2', destination: '/exterior-painting/vinyl-siding-painting', permanent: true },
      { source: '/exterior-painting/the-longevity-of-painted-aluminum-siding-what-to-expect', destination: '/exterior-painting/aluminum-painting', permanent: true },
      { source: '/exterior-painting/vinyl-siding/niagara-falls-painter/creative-approaches-to-painting-vinyl-house-exteriors-in-niagara-falls', destination: '/exterior-painting/vinyl-siding-painting', permanent: true },
      { source: '/exterior-painting/choosing-weather-resistant-paint-for-brick-surfaces', destination: '/exterior-painting/brick-painting', permanent: true },
      { source: '/exterior-painting/spray-painting/troubleshooting-common-problems-in-exterior-spray-painting', destination: '/exterior-painting', permanent: true },
      { source: '/uncategorized/choosing-the-right-paint-for-exterior-stairs-a-comprehensive-guide', destination: '/exterior-painting', permanent: true },
      { source: '/uncategorized', destination: '/blog', permanent: true },

      // --- Crawl-waste cleanup 24 Dec 2026 (GSC: 1,102 dead 404s still crawled;
      // dead flat-city URLs still earning impressions, all verified 404 live) ---
      // Remaining flat city roots -> location pages
      { source: '/guelph', destination: '/locations/guelph', permanent: true },
      { source: '/cambridge', destination: '/locations/cambridge', permanent: true },
      { source: '/newmarket', destination: '/locations/newmarket', permanent: true },
      { source: '/london', destination: '/locations/london', permanent: true },
      { source: '/aurora', destination: '/locations/aurora', permanent: true },
      { source: '/waterloo', destination: '/locations/waterloo', permanent: true },
      { source: '/kitchener', destination: '/locations/kitchener', permanent: true },
      { source: '/st-catharines', destination: '/locations/st-catharines', permanent: true },
      { source: '/vaughan', destination: '/locations/vaughan', permanent: true },
      { source: '/etobicoke', destination: '/locations/etobicoke', permanent: true },
      { source: '/richmond-hill', destination: '/locations/richmond-hill', permanent: true },
      { source: '/niagara-falls', destination: '/locations/niagara-falls', permanent: true },
      { source: '/barrie', destination: '/locations/barrie', permanent: true },
      { source: '/markham', destination: '/locations/markham', permanent: true },
      { source: '/welland', destination: '/locations/welland', permanent: true },
      { source: '/king-city', destination: '/locations/king-city', permanent: true },
      { source: '/caledon', destination: '/locations/caledon', permanent: true },
      { source: '/brantford', destination: '/locations/brantford', permanent: true },
      // Old city-service pattern /exterior-painting/{city} -> location page
      { source: '/exterior-painting/burlington', destination: '/locations/burlington', permanent: true },
      { source: '/exterior-painting/oakville', destination: '/locations/oakville', permanent: true },
      { source: '/exterior-painting/milton', destination: '/locations/milton', permanent: true },
      { source: '/exterior-painting/hamilton', destination: '/locations/hamilton', permanent: true },
      { source: '/exterior-painting/guelph', destination: '/locations/guelph', permanent: true },
      { source: '/exterior-painting/waterloo', destination: '/locations/waterloo', permanent: true },
      { source: '/exterior-painting/kitchener', destination: '/locations/kitchener', permanent: true },
      { source: '/exterior-painting/cambridge', destination: '/locations/cambridge', permanent: true },
      { source: '/exterior-painting/barrie', destination: '/locations/barrie', permanent: true },
      { source: '/exterior-painting/london', destination: '/locations/london', permanent: true },
      { source: '/exterior-painting/st-catharines', destination: '/locations/st-catharines', permanent: true },
      { source: '/exterior-painting/niagara-falls', destination: '/locations/niagara-falls', permanent: true },
      { source: '/exterior-painting/welland', destination: '/locations/welland', permanent: true },
      { source: '/exterior-painting/etobicoke', destination: '/locations/etobicoke', permanent: true },
      { source: '/exterior-painting/mississauga', destination: '/locations/mississauga', permanent: true },
      { source: '/exterior-painting/toronto', destination: '/locations/toronto', permanent: true },
      { source: '/exterior-painting/north-york', destination: '/locations/north-york', permanent: true },
      { source: '/exterior-painting/vaughan', destination: '/locations/vaughan', permanent: true },
      { source: '/exterior-painting/markham', destination: '/locations/markham', permanent: true },
      { source: '/exterior-painting/richmond-hill', destination: '/locations/richmond-hill', permanent: true },
      { source: '/exterior-painting/newmarket', destination: '/locations/newmarket', permanent: true },
      { source: '/exterior-painting/aurora', destination: '/locations/aurora', permanent: true },
      { source: '/exterior-painting/king-city', destination: '/locations/king-city', permanent: true },
      { source: '/exterior-painting/caledon', destination: '/locations/caledon', permanent: true },
      { source: '/exterior-painting/brantford', destination: '/locations/brantford', permanent: true },
      // Dead pages still earning clicks/impressions in GSC
      { source: '/financing', destination: '/contact', permanent: true },
      { source: '/niagara-falls-exterior-painting', destination: '/locations/niagara-falls', permanent: true },
      // Old interior hub tree (exterior twin already handled above)
      { source: '/interior-painting-services', destination: '/interior-painting', permanent: true },
      { source: '/interior-painting-services/basement-painting', destination: '/interior-painting/basement-painting', permanent: true },
      { source: '/interior-painting-services/wall-painting', destination: '/interior-painting/wall-painting', permanent: true },
      { source: '/interior-painting-services/ceiling-painting', destination: '/interior-painting/ceiling-painting', permanent: true },
      { source: '/interior-painting-services/trim-painting', destination: '/interior-painting/trim-painting', permanent: true },
      { source: '/interior-painting-services/door-painting', destination: '/interior-painting/door-painting', permanent: true },
      { source: '/interior-painting-services/cabinet-painting', destination: '/interior-painting/cabinet-painting', permanent: true },
      { source: '/interior-painting-services/:path*', destination: '/interior-painting', permanent: true },
      // Old blog trees -> blog hub (specific stairs-guide rule above still wins, it comes first)
      { source: '/uncategorized/:slug', destination: '/blog', permanent: true },
      { source: '/blog-posts', destination: '/blog', permanent: true },
      { source: '/blog-posts/:path*', destination: '/blog', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
          { key: 'Content-Security-Policy', value: contentSecurityPolicy(true) },
        ],
      },
      {
        source: '/images/project-gallery/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
      ...['/admin-wps/:path*', '/api/:path*'].map(source => ({
        source,
        headers: [{ key: 'Content-Security-Policy', value: contentSecurityPolicy(false) }],
      })),
    ];
  },
};
