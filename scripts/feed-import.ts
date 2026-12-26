/**
 * Reads one downloaded shop feed and links it to the catalogue.
 * Usage: npm run feed:import -- <daka|passasports|plutosport> <feed file> [--write]
 * Without --write it only reports. Feed URLs hold account keys: download them outside the repository.
 */
import { readFile, writeFile } from 'node:fs/promises';
import { matchRows } from '../src/catalog/feeds/match';
import { parseAwin, parseDaisycon, parseTradeTracker } from '../src/catalog/feeds/parsers';
import { RACKETS } from '../src/catalog/rackets';
import type { Offer } from '../src/catalog/offers';

const PARSERS = { daka: parseDaisycon, passasports: parseTradeTracker, plutosport: parseAwin } as const;
const OFFERS_FILE = new URL('../src/catalog/offers.json', import.meta.url);

const [retailer, file, flag] = process.argv.slice(2);
if (!retailer || !(retailer in PARSERS) || !file) {
  console.error('Usage: npm run feed:import -- <daka|passasports|plutosport> <feed file> [--write]');
  process.exit(1);
}
const id = retailer as keyof typeof PARSERS;
const rows = PARSERS[id](await readFile(file, 'utf8'));
const { matches, doubtful } = matchRows(rows, RACKETS);

// One offer per racket: rows of one product (sizes, colours) collapse to the lowest price, in stock first.
const best = new Map<string, Offer>();
const today = new Date().toISOString().slice(0, 10);
for (const { slug, row } of matches) {
  const offer: Offer = { racket: slug, retailer: id, url: row.clickUrl, priceEur: row.priceEur, inStock: row.inStock, readAt: today };
  const current = best.get(slug);
  if (!current || Number(offer.inStock) - Number(current.inStock) > 0 || (offer.inStock === current.inStock && offer.priceEur < current.priceEur)) {
    best.set(slug, offer);
  }
}

console.log(`${rows.length} rows, ${best.size} rackets linked, ${doubtful.length} to check by hand`);
for (const row of doubtful.slice(0, 40)) console.log(`  check: ${row.brand} | ${row.title} | ${row.priceEur}`);

if (flag === '--write') {
  // A feed that suddenly links nothing is more likely broken than empty: keep what we had.
  if (best.size === 0) {
    console.error('Nothing linked; offers.json left unchanged.');
    process.exit(1);
  }
  const existing = JSON.parse(await readFile(OFFERS_FILE, 'utf8')) as Offer[];
  const next = [...existing.filter((o) => o.retailer !== id), ...best.values()].sort(
    (a, b) => a.racket.localeCompare(b.racket) || a.retailer.localeCompare(b.retailer),
  );
  await writeFile(OFFERS_FILE, `${JSON.stringify(next, null, 2)}\n`);
}
