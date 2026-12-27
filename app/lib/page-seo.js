import pages from '../data/page-seo.json';
import photos from '../data/photo-seo.json';
import { ImageSeoProvider } from '../components/seo-image';

function socialImages(images) {
  return Array.isArray(images) ? images.map(image => {
    const source = typeof image === 'object' && image !== null ? image.url : image;
    if (typeof source !== 'string') return image;
    const path = source.replace(/^https:\/\/wepaintsiding\.com(?=\/)/, '');
    const photo = photos[path];
    if (!photo) return image;
    return { ...(typeof image === 'object' ? image : { url: image }), alt: photo.alt };
  }) : images;
}

export function withPageSeo(path, baseline) {
  const page = pages[path];
  if (!page) return baseline;
  const { title, description } = page;
  const social = { title, description };
  return {
    ...baseline,
    ...social,
    openGraph: {
      type: 'website', locale: 'en_CA', siteName: 'We Paint Siding',
      ...baseline.openGraph, ...social,
      images: socialImages(baseline.openGraph?.images ?? [{url: '/images/exterior/house.webp', width:1536, height:1024, alt:'Freshly painted exterior on an Ontario home'}]),
    },
    twitter: {
      card: 'summary_large_image', ...baseline.twitter, ...social,
      images: socialImages(baseline.twitter?.images ?? baseline.openGraph?.images ?? ['/images/exterior/house.webp']),
    },
  };
}

export function PageImageSeo({ path, children }) {
  const page = pages[path];
  const value = page ? { heroSrc: page.heroSrc, heroTitle: page.heroTitle } : null;
  return <ImageSeoProvider value={value}>{children}</ImageSeoProvider>;
}
