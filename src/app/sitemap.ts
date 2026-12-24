import type { MetadataRoute } from 'next';
import { RACKETS } from '@/catalog/rackets';
import { absoluteUrl } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...['/', '/racketwijzer', '/rackets'].map((p) => ({ url: absoluteUrl(p) })),
    ...RACKETS.map((r) => ({ url: absoluteUrl(`/rackets/${r.slug}`) })),
  ];
}
