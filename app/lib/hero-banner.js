import sprayReplacements from '../data/spray-replacements.json';

export const defaultHero = '/images/approved-home/house.webp';

// Small portrait photos and editorial cards are fine in their original
// contexts, but not when cropped and enlarged across the entire hero.
const bannerReplacements = {
  '/images/company/098-we-paint-siding-gta-898x1024-1.webp': '/images/about/van.webp',
  '/images/company/035-stunning-house-with-fresh-white-siding.webp': '/images/subservices/siding-painting/hero.webp',
  '/images/interior-reference/trim.webp': '/images/interior-reference/dining.webp',
  '/images/blog-editorial/exterior-cover.webp': '/images/exterior/house.webp',
  '/images/blog-editorial/cabinet-cover.webp': '/images/approved-home/cabinet-feature.webp',
  '/images/blog-editorial/preparation-cover.webp': '/images/vinyl-design/vinyl-preparation.webp',
  '/images/blog-editorial/colour-cover.webp': '/images/approved-home/slate-house.webp',
  '/images/blog-editorial/care-cover.webp': '/images/approved-home/door.webp',
};

export function heroImageSource(src) {
  return bannerReplacements[src] || sprayReplacements[src]?.src || src || defaultHero;
}

// The photograph is decorative; page headings and descriptions remain real text.
export function heroBanner(src = defaultHero, position = 'center 48%') {
  return {
    // Optimizer-sized hero (same photo/design, lighter LCP payload).
    '--wps-hero-image': `url(${JSON.stringify('/_next/image?url=' + encodeURIComponent(heroImageSource(src)) + '&w=1080&q=75')})`,
    '--wps-hero-position': position,
  };
}
