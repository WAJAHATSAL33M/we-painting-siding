import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';
import { heroImageSource } from './hero-banner';
import { wpsStore } from './wps-store';

// For newly published articles, keep suitable custom photographs and use a
// relevant full-size banner when the cover is small, portrait or missing.
export function blogCategoryHero(category = '') {
  const label = String(category).toLowerCase();
  if (/cabinet|kitchen/.test(label)) return '/images/approved-home/cabinet-feature.webp';
  if (/ceiling|interior|wall|trim/.test(label)) return '/images/approved-home/living.webp';
  if (/prepar|planning/.test(label)) return '/images/vinyl-design/vinyl-preparation.webp';
  if (/colou?r/.test(label)) return '/images/approved-home/slate-house.webp';
  if (/mainten|care/.test(label)) return '/images/approved-home/door.webp';
  return '/images/exterior/house.webp';
}

export async function blogHero(post) {
  const fallback = blogCategoryHero(post.category);
  if (!post.image) return fallback;
  const src = heroImageSource(post.image);

  try {
    let bytes;
    if (/^\/images\/[a-z0-9_./-]+\.(?:png|jpe?g|webp|avif)$/i.test(src) && !src.includes('..')) {
      bytes = await readFile(join(process.cwd(), 'public', src.slice(1)));
    } else {
      const media = /^\/blog-media\/([a-f0-9-]{36})$/i.exec(src);
      if (!media) return fallback;
      bytes = wpsStore().prepare('SELECT content FROM blog_media WHERE id = ?').get(media[1])?.content;
    }
    if (!bytes) return fallback;
    const { width, height } = await sharp(bytes).metadata();
    if (width >= 1440 && height >= 720 && width / height >= 1.25) return src;
  } catch {
    // A broken or unreadable cover must not leave the hero blank.
  }
  return fallback;
}
