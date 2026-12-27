/**
 * Read-only parsers for the three feed formats of the partner networks, after the ones of jouwhockeystick.nl:
 * Daisycon (Daka), TradeTracker (PassaSports) and Awin (Plutosport). Rows without a price or link are dropped.
 */
import { parseCsv } from '@/lib/csv';
import type { FeedRow } from './types';

const unwrap = (value: string) =>
  value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .trim();

// The opening tag may carry attributes: TradeTracker writes <price currency="EUR">.
const tag = (block: string, name: string) => unwrap(block.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`))?.[1] ?? '');

const isHttps = (url: string) => url.startsWith('https://');

function row(input: Omit<FeedRow, 'ean' | 'articleCode'> & { ean: string; articleCode?: string }): FeedRow | null {
  const { ean, articleCode, ...rest } = input;
  if (!rest.title || !(rest.priceEur > 0) || !isHttps(rest.clickUrl)) return null;
  return { ...rest, ...(/^\d{8,14}$/.test(ean) ? { ean } : {}), ...(articleCode ? { articleCode } : {}) };
}

const compact = (rows: (FeedRow | null)[]) => rows.filter((r): r is FeedRow => r !== null);

export function parseDaisycon(xml: string): FeedRow[] {
  return compact(
    xml.split('<product_info>').slice(1).map((block) =>
      row({
        title: tag(block, 'title'),
        brand: tag(block, 'brand'),
        ean: tag(block, 'ean'),
        // The manufacturer's article code, e.g. 222046 for HEAD.
        articleCode: tag(block, 'model'),
        priceEur: Number(tag(block, 'price')),
        inStock: /^(true|yes|1)$/i.test(tag(block, 'in_stock')) || Number(tag(block, 'in_stock_amount')) > 0,
        clickUrl: tag(block, 'link'),
        context: [tag(block, 'title'), tag(block, 'category'), tag(block, 'category_path'), tag(block, 'description')].join(' '),
      }),
    ),
  );
}

export function parseTradeTracker(xml: string): FeedRow[] {
  return compact(
    [...xml.matchAll(/<product[\s>][\s\S]*?<\/product>/g)].map(([block]) => {
      const property = (name: string) =>
        [...block.matchAll(new RegExp(`<property name="${name}">([\\s\\S]*?)</property>`, 'g'))]
          .flatMap(([, body = '']) => [...body.matchAll(/<value>([\s\S]*?)<\/value>/g)].map((v) => unwrap(v[1] ?? '')));
      return row({
        title: tag(block, 'name'),
        brand: property('brand')[0] ?? '',
        ean: property('EAN')[0] ?? '',
        priceEur: Number(tag(block, 'price')),
        inStock: property('availability')[0] === 'in stock' && Number(property('stock')[0] ?? '0') > 0,
        clickUrl: tag(block, 'URL'),
        context: [tag(block, 'name'), ...property('sport'), ...property('categoryPath'), tag(block, 'description')].join(' '),
      });
    }),
  );
}

export function parseAwin(csv: string): FeedRow[] {
  return compact(
    parseCsv(csv).map((r) =>
      row({
        title: r.product_name ?? '',
        brand: r.brand_name ?? '',
        ean: r.ean || r.product_GTIN || '',
        priceEur: Number(r.search_price),
        // A missing stock column is unknown, never "in stock".
        inStock: /^(1|yes|true)$/i.test(r.in_stock ?? '') || Number(r.stock_quantity) > 0,
        clickUrl: r.aw_deep_link ?? '',
        context: [r.product_name, r.merchant_category, r.category_name, r.product_type, r.description].join(' '),
      }),
    ),
  );
}
