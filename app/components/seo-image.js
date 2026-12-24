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
  return <img {...props} src={src} {...text}/>;
}
