import sprayReplacements from '../data/spray-replacements.json';

export const defaultHero = '/images/approved-home/house.webp';

// The photograph is decorative; page headings and descriptions remain real text.
export function heroBanner(src = defaultHero, position = 'center 48%') {
  const image = sprayReplacements[src]?.src || src || defaultHero;
  return {
    '--wps-hero-image': `url(${JSON.stringify(image)})`,
    '--wps-hero-position': position,
  };
}
