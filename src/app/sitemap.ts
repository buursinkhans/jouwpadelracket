import type { MetadataRoute } from 'next';
import { RACKETS } from '@/catalog/rackets';
import { ARTICLES } from '@/content/articles';
import { absoluteUrl } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...['/', '/racketwijzer', '/rackets', '/vergelijk', '/zo-werkt-ons-advies', '/kennis', '/privacy'].map((p) => ({ url: absoluteUrl(p) })),
    ...ARTICLES.map((a) => ({ url: absoluteUrl(`/kennis/${a.slug}`) })),
    ...RACKETS.map((r) => ({ url: absoluteUrl(`/rackets/${r.slug}`) })),
  ];
}
