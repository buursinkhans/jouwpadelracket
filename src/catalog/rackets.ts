import { racketSchema, type Racket } from './schema';

/**
 * The catalogue. Every value comes from a brand's own shop or site (docs: CLAUDE.md), with the date it was read.
 * Never add a racket or value without a source. The price is the brand's list price (the original price where the
 * shop shows a lower sale price) and is only presented as "richtprijs". Balance is unknown where the brand states
 * none or it is adjustable.
 */
type Spec = {
  slug: string;
  brand: string;
  name: string;
  url: string;
  checked: string;
  year: number;
  shape: 'rond' | 'druppel' | 'diamant';
  balance?: 'laag' | 'midden' | 'hoog';
  weight: [number, number];
  price: number;
  /** Set when the list price comes from another page or date than the specs. */
  priceUrl?: string;
  priceChecked?: string;
  /** Colour variants of one model share this key, so the advice shows the model once. */
  model?: string;
};

const HEAD = 'https://www.head.com/nl_NL/product';
const ADIDAS_NL = 'https://www.adidas.nl';
const ADIDAS = 'https://allforpadel.com/en/padel-rackets';
const NOX = 'https://noxsport.com/en/products';

const SPECS: Spec[] = [
  { slug: 'head-radical-motion-2026', brand: 'HEAD', name: 'Radical Motion 2026', url: `${HEAD}/radical-motion-2026-222046`, checked: '2026-12-24', year: 2026, shape: 'druppel', balance: 'midden', weight: [355, 355], price: 200 },
  { slug: 'head-radical-team-2026', brand: 'HEAD', name: 'Radical Team 2026', url: `${HEAD}/radical-team-2026-222056`, checked: '2026-12-24', year: 2026, shape: 'druppel', balance: 'laag', weight: [360, 360], price: 180 },
  { slug: 'head-extreme-motion-2026', brand: 'HEAD', name: 'Extreme Motion 2026', url: `${HEAD}/extreme-motion-2026-223136`, checked: '2026-12-24', year: 2026, shape: 'diamant', balance: 'hoog', weight: [360, 360], price: 240 },
  { slug: 'head-extreme-pro-2026', brand: 'HEAD', name: 'Extreme Pro 2026', url: `${HEAD}/extreme-pro-2026-223126`, checked: '2026-12-24', year: 2026, shape: 'diamant', balance: 'hoog', weight: [370, 370], price: 280 },
  { slug: 'adidas-metalbone-2026', brand: 'adidas', name: 'Metalbone 2026', url: `${ADIDAS}/7521-padel-racket-adidas-metalbone-2026-ale-galan-8435739405802.html`, checked: '2026-12-24', year: 2026, shape: 'diamant', balance: 'hoog', weight: [345, 360], price: 400, priceUrl: `${ADIDAS_NL}/metalbone-2026-padelracket/KL2612.html`, priceChecked: '2026-12-24' },
  { slug: 'adidas-metalbone-hrd-2026', brand: 'adidas', name: 'Metalbone HRD+ 2026', url: `${ADIDAS}/7522-padel-racket-adidas-metalbone-hrd-2026-ale-galan-8435739405826.html`, checked: '2026-12-24', year: 2026, shape: 'diamant', balance: 'hoog', weight: [345, 360], price: 400, priceUrl: `${ADIDAS_NL}/metalbone-hrd_-2026-padelracket/KL2614.html`, priceChecked: '2026-12-18' },
  { slug: 'adidas-metalbone-ctrl-2026', brand: 'adidas', name: 'Metalbone Ctrl 2026', url: `${ADIDAS}/7525-padel-racket-adidas-metalbone-ctrl-2026-8435739405819.html`, checked: '2026-12-24', year: 2026, shape: 'rond', balance: 'midden', weight: [345, 360], price: 400, priceUrl: `${ADIDAS_NL}/metalbone-ctrl-2026-racket/KL2613.html`, priceChecked: '2026-12-24' },
  { slug: 'adidas-metalbone-team-2026', brand: 'adidas', name: 'Metalbone Team 2026', url: `${ADIDAS}/7530-padel-racket-adidas-metalbone-team-2026-8435739405857.html`, checked: '2026-10-16', year: 2026, shape: 'diamant', balance: 'hoog', weight: [360, 375], price: 200 },
  { slug: 'adidas-metalbone-carbon-ctrl-2026', brand: 'adidas', name: 'Metalbone Carbon Ctrl 2026', url: `${ADIDAS}/7534-padel-racket-adidas-metalbone-carbon-ctrl-2026-8435739405840.html`, checked: '2026-12-24', year: 2026, shape: 'rond', balance: 'midden', weight: [360, 375], price: 260, priceUrl: `${ADIDAS_NL}/metalbone-carbon-ctrl-2026-padelracket/KL2621.html`, priceChecked: '2026-12-15' },
  { slug: 'nox-at10-genius-12k-alum-xtrem-2026', brand: 'NOX', name: 'AT10 Genius 12K Alum Xtrem 2026', url: `${NOX}/pala-at10-genius-12k-alum-xtrem-2026-by-agustin-tapia`, checked: '2026-12-24', year: 2026, shape: 'druppel', weight: [360, 375], price: 389.99 },
  { slug: 'nox-at10-genius-attack-18k-alum-2026', brand: 'NOX', name: 'AT10 Genius Attack 18K Alum 2026', url: `${NOX}/pala-at10-genius-attack-18k-alum-2026-by-agustin-tapia`, checked: '2026-12-24', year: 2026, shape: 'diamant', balance: 'hoog', weight: [360, 375], price: 359.99 },
  { slug: 'nox-ml10-ventus-control-3k-2026', brand: 'NOX', name: 'ML10 Ventus Control 3K 2026', url: `${NOX}/pala-ml10-ventus-3k-by-miguel-lamperti`, checked: '2026-12-24', year: 2026, shape: 'rond', balance: 'midden', weight: [360, 375], price: 339.99 },
  { slug: 'nox-x-hero-white-2026', brand: 'NOX', name: 'X-Hero White 2026', url: `${NOX}/pala-x-hero-white`, checked: '2026-12-24', year: 2026, shape: 'rond', weight: [350, 360], price: 64.99, model: 'nox-x-hero' },
  { slug: 'nox-x-zero-blue-2026', brand: 'NOX', name: 'X-Zero Blue 2026', url: `${NOX}/pala-x-zero-blue`, checked: '2026-12-05', year: 2026, shape: 'rond', weight: [350, 360], price: 64.99, model: 'nox-x-zero' },
  { slug: 'head-radical-pro-2026', brand: 'HEAD', name: 'Radical Pro 2026', url: `${HEAD}/radical-pro-2026-222036`, checked: '2026-12-24', year: 2026, shape: 'druppel', balance: 'midden', weight: [370, 370], price: 240 },
  { slug: 'nox-x-zero-red-2026', brand: 'NOX', name: 'X-Zero Red 2026', url: `${NOX}/pala-x-zero-red`, checked: '2026-12-24', year: 2026, shape: 'rond', weight: [350, 360], price: 64.99, model: 'nox-x-zero' },
  { slug: 'nox-x-hero-red-2026', brand: 'NOX', name: 'X-Hero Red 2026', url: `${NOX}/pala-x-hero-red`, checked: '2026-12-24', year: 2026, shape: 'rond', weight: [350, 360], price: 64.99, model: 'nox-x-hero' },
  { slug: 'nox-at10-genius-attack-12k-alum-xtrem-2026', brand: 'NOX', name: 'AT10 Genius Attack 12K Alum Xtrem 2026', url: `${NOX}/pala-at10-genius-attack-12k-alum-xtrem-2026-by-agustin-tapia`, checked: '2026-12-24', year: 2026, shape: 'diamant', balance: 'hoog', weight: [360, 375], price: 359.99 },
  { slug: 'nox-at10-genius-18k-alum-2026', brand: 'NOX', name: 'AT10 Genius 18K Alum 2026', url: `${NOX}/pala-at10-genius-18k-alum-2026-by-agustin-tapia`, checked: '2026-12-24', year: 2026, shape: 'druppel', weight: [360, 375], price: 389.99 },
  { slug: 'nox-at10-pro-cup-hard-2026', brand: 'NOX', name: 'AT10 Pro Cup Hard 2026', url: `${NOX}/pala-at10-pro-cup-hard-2026-by-agustin-tapia`, checked: '2026-12-24', year: 2026, shape: 'druppel', weight: [360, 375], price: 199.99 },
  { slug: 'nox-equation-soft-advanced-2026', brand: 'NOX', name: 'Equation Soft Advanced 2026', url: `${NOX}/pala-equation-soft-advanced`, checked: '2026-12-24', year: 2026, shape: 'rond', balance: 'midden', weight: [360, 375], price: 124.99 },
  { slug: 'nox-equation-hard-advanced-2026', brand: 'NOX', name: 'Equation Hard Advanced 2026', url: `${NOX}/pala-equation-hard-advanced`, checked: '2026-12-24', year: 2026, shape: 'rond', balance: 'midden', weight: [355, 365], price: 124.99 },
  { slug: 'nox-ea10-ventus-hybrid-12k-xtrem-2026', brand: 'NOX', name: 'EA10 Ventus Hybrid 12K Xtrem 2026', url: `${NOX}/ea10-ventus-hybrid-12k-xtrem-by-edu-alonso`, checked: '2026-12-23', year: 2026, shape: 'druppel', balance: 'midden', weight: [360, 375], price: 339.99 },
  { slug: 'nox-vk10-ventus-control-12k-2026', brand: 'NOX', name: 'VK10 Ventus Control 12K 2026', url: `${NOX}/pala-vk10-ventus-12k-by-aranzazu-osoro`, checked: '2026-12-24', year: 2026, shape: 'rond', weight: [360, 375], price: 299.99 },
  { slug: 'adidas-metalbone-2027', brand: 'adidas', name: 'Metalbone 2027', url: `${ADIDAS}/7862-padel-racket-adidas-metalbone-2027-ale-galan-8435739410059.html`, checked: '2026-12-24', year: 2027, shape: 'diamant', balance: 'hoog', weight: [345, 360], price: 400, priceUrl: `${ADIDAS_NL}/metalbone-2027-racket/KN0896.html`, priceChecked: '2026-12-24' },
  { slug: 'adidas-cross-it-light-2027', brand: 'adidas', name: 'Cross IT Light 2027', url: `${ADIDAS}/7873-padel-racket-adidas-cross-it-light-2027-martita-ortega-8435739409794.html`, checked: '2026-12-24', year: 2027, shape: 'rond', balance: 'midden', weight: [345, 360], price: 300 },
  { slug: 'adidas-arrow-hit-2027', brand: 'adidas', name: 'Arrow Hit 2027', url: `${ADIDAS}/7866-padel-racket-adidas-arrow-hit-2027-8435739409893.html`, checked: '2026-12-24', year: 2027, shape: 'diamant', balance: 'hoog', weight: [360, 375], price: 400 },
  { slug: 'adidas-metalbone-carbon-2027', brand: 'adidas', name: 'Metalbone Carbon 2027', url: `${ADIDAS}/7864-padel-racket-adidas-metalbone-carbon-2027-8435739410080.html`, checked: '2026-12-24', year: 2027, shape: 'diamant', balance: 'hoog', weight: [360, 375], price: 260 },
];

function toRacket(s: Spec): unknown {
  const source = { kind: 'brand-website', url: s.url, lastVerifiedAt: s.checked };
  const known = <T>(value: T) => ({ status: 'confirmed', value, source });
  const priceSource = { kind: 'brand-website', url: s.priceUrl ?? s.url, lastVerifiedAt: s.priceChecked ?? s.checked };
  return {
    slug: s.slug,
    brand: s.brand,
    name: s.name,
    modelYear: known(s.year),
    shape: known(s.shape),
    balance: s.balance ? known(s.balance) : { status: 'unknown' },
    weightG: known({ min: s.weight[0], max: s.weight[1] }),
    listPriceEur: { status: 'confirmed', value: s.price, source: priceSource },
    model: s.model,
    // Both stand in the address of the brand's product page.
    ean: s.url.match(/-(\d{13})\.html$/)?.[1],
    articleCode: s.brand === 'HEAD' ? s.url.match(/-(\d{6})$/)?.[1] : undefined,
  };
}

export const RACKETS: readonly Racket[] = SPECS.map((s) => racketSchema.parse(toRacket(s)));

export function getRacket(slug: string): Racket | undefined {
  return RACKETS.find((r) => r.slug === slug);
}
