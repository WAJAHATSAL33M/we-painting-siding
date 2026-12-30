'use client';

import { createContext, useContext } from 'react';
import photoSeo from '../data/photo-seo.json';

const ImageSeoContext = createContext(null);

export function ImageSeoProvider({ value, children }) {
  return <ImageSeoContext.Provider value={value}>{children}</ImageSeoContext.Provider>;
}

export function useImageSeo(src, alt, title) {
  const page = useContext(ImageSeoContext);
  const photo = page ? photoSeo[src] : undefined;
  const heroTitle = page?.heroSrc === src ? page.heroTitle : undefined;
  return { alt: photo?.alt ?? alt, title: heroTitle ?? photo?.title ?? title };
}

export default function SeoImage({ src, alt, title, ...props }) {
  const text = useImageSeo(src, alt, title);
  // Serve responsive sizes through the Next image optimizer; same image,
  // same layout, far fewer bytes on mobile (Core Web Vitals, 30 Dec 2026).
  const responsive = typeof src === 'string' && src.startsWith('/images/') && !props.srcSet
    ? {
        srcSet: [384, 640, 828, 1080, 1536]
          .map(w => `/_next/image?url=${encodeURIComponent(src)}&w=${w}&q=75 ${w}w`)
          .join(', '),
        sizes: props.sizes || '(max-width: 768px) 100vw, 50vw',
      }
    : {};
  return <img {...props} {...responsive} src={src} {...text}/>;
}
