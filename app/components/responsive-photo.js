import Image from 'next/image';

export default function ResponsivePhoto({ src, width, height, sizes, ...props }) {
  const dimensions = { width: Number(width), height: Number(height) };
  const optimized = typeof src === 'string' && /^\/images\/.+\.webp$/i.test(src)
    && dimensions.width > 0 && dimensions.height > 0;
  if (!optimized) return <img {...props} src={src} width={width} height={height}/>;

  return <Image {...props} {...dimensions} src={src}
    sizes={sizes ?? '(max-width: 767px) 100vw, (max-width: 1100px) 80vw, 900px'}
    quality={82}/>;
}
