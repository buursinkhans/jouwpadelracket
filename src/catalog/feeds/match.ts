/**
 * Links feed rows to catalogue rackets, only when certain: the same barcode, the same article code of the brand,
 * or the same brand and exactly the same model words including the model year, on a row that is about padel (tennis rackets share names such as "Radical Team").
 * Everything doubtful is reported for a manual check and never shown on the site.
 */
import type { Racket } from '@/catalog/schema';
import type { FeedRow } from './types';

const GENERIC = new Set(['padel', 'racket', 'rackets', 'padelracket', 'padelrackets', 'senior', 'unisex']);
const COLOURS = new Set(['black', 'white', 'red', 'blue', 'green', 'zwart', 'wit', 'rood', 'blauw', 'groen', 'grey', 'grijs']);

export function words(text: string): string[] {
  return text
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/\+/g, ' plus ')
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
}

function modelKey(name: string, brand: string, keepColours: boolean): string {
  const skip = new Set(words(brand));
  return [...new Set(words(name).filter((w) => !GENERIC.has(w) && !skip.has(w) && (keepColours || !COLOURS.has(w))))]
    .sort()
    .join(' ');
}

export type Match = { slug: string; row: FeedRow };

export function matchRows(rows: readonly FeedRow[], rackets: readonly Racket[]): { matches: Match[]; doubtful: FeedRow[] } {
  const matches: Match[] = [];
  const doubtful: FeedRow[] = [];
  for (const row of rows) {
    if (!/padel/i.test(`${row.context} ${row.clickUrl}`)) continue;
    const brand = words(row.brand).join('');
    const sameBrand = rackets.filter((r) => words(r.brand).join('') === brand);
    if (sameBrand.length === 0) continue;
    const byCode = sameBrand.filter(
      (r) => (r.ean !== undefined && r.ean === row.ean) || (r.articleCode !== undefined && r.articleCode === row.articleCode),
    );
    const found = byCode.length ? byCode : sameBrand.filter((r) => {
      const keepColours = words(r.name).some((w) => COLOURS.has(w));
      return modelKey(row.title, r.brand, keepColours) === modelKey(r.name, r.brand, keepColours);
    });
    if (found.length === 1 && found[0]) matches.push({ slug: found[0].slug, row });
    else doubtful.push(row);
  }
  return { matches, doubtful };
}
