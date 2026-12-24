import { racketSchema, type Racket } from './schema';

/**
 * The catalogue. Every value comes from the brand's own shop (docs: CLAUDE.md), with the date it was read.
 * Never add a racket or value without a source. The price is the price shown in the brand shop on that date and is
 * only presented as "richtprijs". Balance is unknown where the brand states none or it is adjustable.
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
};

const HEAD = 'https://www.head.com/en_SK/product';
const ADIDAS = 'https://allforpadel.com/en/padel-rackets';
const NOX = 'https://noxsport.com/en/products';

const SPECS: Spec[] = [
  { slug: 'head-radical-motion-2026', brand: 'HEAD', name: 'Radical Motion 2026', url: `${HEAD}/radical-motion-2026-222046`, checked: '2026-12-24', year: 2026, shape: 'druppel', balance: 'midden', weight: [355, 355], price: 200 },
  { slug: 'head-radical-team-2026', brand: 'HEAD', name: 'Radical Team 2026', url: `${HEAD}/radical-team-2026-222056`, checked: '2026-12-09', year: 2026, shape: 'druppel', balance: 'laag', weight: [360, 360], price: 126 },
  { slug: 'head-extreme-motion-2026', brand: 'HEAD', name: 'Extreme Motion 2026', url: `${HEAD}/extreme-motion-2026-223136`, checked: '2026-12-24', year: 2026, shape: 'diamant', balance: 'hoog', weight: [360, 360], price: 240 },
  { slug: 'head-extreme-pro-2026', brand: 'HEAD', name: 'Extreme Pro 2026', url: `${HEAD}/extreme-pro-2026-223126`, checked: '2026-12-24', year: 2026, shape: 'diamant', balance: 'hoog', weight: [370, 370], price: 280 },
  { slug: 'adidas-metalbone-2026', brand: 'adidas', name: 'Metalbone 2026', url: `${ADIDAS}/7521-padel-racket-adidas-metalbone-2026-ale-galan-8435739405802.html`, checked: '2026-12-24', year: 2026, shape: 'diamant', balance: 'hoog', weight: [345, 360], price: 234 },
  { slug: 'adidas-metalbone-hrd-2026', brand: 'adidas', name: 'Metalbone HRD+ 2026', url: `${ADIDAS}/7522-padel-racket-adidas-metalbone-hrd-2026-ale-galan-8435739405826.html`, checked: '2026-12-24', year: 2026, shape: 'diamant', balance: 'hoog', weight: [345, 360], price: 234 },
  { slug: 'adidas-metalbone-ctrl-2026', brand: 'adidas', name: 'Metalbone Ctrl 2026', url: `${ADIDAS}/7525-padel-racket-adidas-metalbone-ctrl-2026-8435739405819.html`, checked: '2026-12-24', year: 2026, shape: 'rond', balance: 'midden', weight: [345, 360], price: 234 },
  { slug: 'adidas-metalbone-team-2026', brand: 'adidas', name: 'Metalbone Team 2026', url: `${ADIDAS}/7530-padel-racket-adidas-metalbone-team-2026-8435739405857.html`, checked: '2026-12-24', year: 2026, shape: 'diamant', balance: 'hoog', weight: [360, 375], price: 120 },
  { slug: 'adidas-metalbone-carbon-ctrl-2026', brand: 'adidas', name: 'Metalbone Carbon Ctrl 2026', url: `${ADIDAS}/7534-padel-racket-adidas-metalbone-carbon-ctrl-2026-8435739405840.html`, checked: '2026-12-24', year: 2026, shape: 'rond', balance: 'midden', weight: [360, 375], price: 156 },
  { slug: 'nox-at10-genius-12k-alum-xtrem-2026', brand: 'NOX', name: 'AT10 Genius 12K Alum Xtrem 2026', url: `${NOX}/pala-at10-genius-12k-alum-xtrem-2026-by-agustin-tapia`, checked: '2026-12-24', year: 2026, shape: 'druppel', weight: [360, 375], price: 229.99 },
  { slug: 'nox-at10-genius-attack-18k-alum-2026', brand: 'NOX', name: 'AT10 Genius Attack 18K Alum 2026', url: `${NOX}/pala-at10-genius-attack-18k-alum-2026-by-agustin-tapia`, checked: '2026-12-24', year: 2026, shape: 'diamant', balance: 'hoog', weight: [360, 375], price: 189.99 },
  { slug: 'nox-ml10-ventus-control-3k-2026', brand: 'NOX', name: 'ML10 Ventus Control 3K 2026', url: `${NOX}/pala-ml10-ventus-3k-by-miguel-lamperti`, checked: '2026-12-16', year: 2026, shape: 'rond', balance: 'midden', weight: [360, 375], price: 169.99 },
  { slug: 'nox-x-hero-white-2026', brand: 'NOX', name: 'X-Hero White 2026', url: `${NOX}/pala-x-hero-white`, checked: '2026-12-24', year: 2026, shape: 'rond', weight: [350, 360], price: 64.99 },
  { slug: 'nox-x-zero-blue-2026', brand: 'NOX', name: 'X-Zero Blue 2026', url: `${NOX}/pala-x-zero-blue`, checked: '2026-12-05', year: 2026, shape: 'rond', weight: [350, 360], price: 64.99 },
];

function toRacket(s: Spec): unknown {
  const source = { kind: 'brand-website', url: s.url, lastVerifiedAt: s.checked };
  const known = <T>(value: T) => ({ status: 'confirmed', value, source });
  return {
    slug: s.slug,
    brand: s.brand,
    name: s.name,
    modelYear: known(s.year),
    shape: known(s.shape),
    balance: s.balance ? known(s.balance) : { status: 'unknown' },
    weightG: known({ min: s.weight[0], max: s.weight[1] }),
    listPriceEur: known(s.price),
  };
}

export const RACKETS: readonly Racket[] = SPECS.map((s) => racketSchema.parse(toRacket(s)));

export function getRacket(slug: string): Racket | undefined {
  return RACKETS.find((r) => r.slug === slug);
}
