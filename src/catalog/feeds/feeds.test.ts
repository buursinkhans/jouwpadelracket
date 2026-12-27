import { describe, expect, it } from 'vitest';
import { fixture } from '@/advice-engine/testFixtures';
import { offersFor, type Offer } from '@/catalog/offers';
import { matchRows } from './match';
import { parseAwin, parseDaisycon, parseTradeTracker } from './parsers';
import type { FeedRow } from './types';

// Invented feed rows in the three formats.
const DAISYCON = `<product_info><title><![CDATA[Testmerk Testracket 2026]]></title><brand>Testmerk</brand><price>99.95</price><price_old>150</price_old>
<in_stock>true</in_stock><link>https://example.com/c?a=1&amp;b=2</link><category>Padel</category></product_info>`;
const TRADETRACKER = `<product ID="1"><name>Testmerk Testracket 2026</name><price currency="EUR">110</price><URL>https://example.com/t</URL>
<property name="brand"><value>Testmerk</value></property><property name="categoryPath"><value>Padel > Rackets</value></property>
<property name="availability"><value>in stock</value></property><property name="stock"><value>2</value></property></product>`;
const AWIN = `product_name,brand_name,search_price,aw_deep_link,merchant_category\nTestmerk Testracket 2026,Testmerk,120,https://example.com/a,Padel`;

const rackets = [fixture({ name: 'Testracket 2026' })];
const feedRow = (title: string, context = 'padel'): FeedRow => ({ title, brand: 'Testmerk', priceEur: 1, inStock: true, clickUrl: 'https://example.com/x', context });

describe('feed parsers', () => {
  it('reads price, stock and link and ignores from-prices', () => {
    expect(parseDaisycon(DAISYCON)[0]).toMatchObject({ priceEur: 99.95, inStock: true, clickUrl: 'https://example.com/c?a=1&b=2' });
    expect(parseTradeTracker(TRADETRACKER)[0]).toMatchObject({ brand: 'Testmerk', priceEur: 110, inStock: true });
    expect(parseAwin(AWIN)[0]).toMatchObject({ priceEur: 120, inStock: false });
  });
});

describe('matching', () => {
  it('links the same model and year, whatever the generic words and colour', () => {
    const { matches } = matchRows([feedRow('Testmerk Padelracket Testracket 2026 Black')], rackets);
    expect(matches).toHaveLength(1);
  });

  it('never guesses another variant, another year or a missing year', () => {
    const rows = ['Testracket Light 2026', 'Testracket 2025', 'Testracket'].map((t) => feedRow(t));
    const { matches, doubtful } = matchRows(rows, rackets);
    expect(matches).toHaveLength(0);
    expect(doubtful).toHaveLength(3);
  });

  it('links on barcode or article code even when the title differs', () => {
    const coded = [fixture({ name: 'Testracket 2026', ean: '8435739405802', articleCode: '222046' })];
    expect(matchRows([{ ...feedRow('Testracket Galan'), ean: '8435739405802' }], coded).matches).toHaveLength(1);
    expect(matchRows([{ ...feedRow('Testracket Galan'), articleCode: '222046' }], coded).matches).toHaveLength(1);
    expect(matchRows([{ ...feedRow('Testracket Galan'), ean: '8435739405819' }], coded).matches).toHaveLength(0);
  });

  it('ignores a racket of the same name for another sport', () => {
    expect(matchRows([feedRow('Testracket 2026', 'tennis')], rackets).matches).toHaveLength(0);
  });
});

describe('where to buy', () => {
  const offer = (retailer: Offer['retailer'], priceEur: number, readAt: string): Offer => ({ racket: 'r', retailer, url: 'https://example.com', priceEur, inStock: true, readAt });
  const offers = [offer('daka', 120, '2026-12-26'), offer('plutosport', 100, '2026-12-26'), offer('bolcom', 50, '2026-11-01')];
  const now = new Date('2026-12-26T12:00:00Z');

  it('shows nothing without an approved programme', () => {
    expect(offersFor('r', now, offers)).toEqual([]);
  });

  it('sorts current prices from low to high and puts a stale price last', () => {
    expect(offersFor('r', now, offers, () => true).map((o) => o.retailer)).toEqual(['plutosport', 'daka', 'bolcom']);
  });
});
