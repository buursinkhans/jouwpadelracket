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
  /** Left out where the brand states none. */
  year?: number;
  shape?: 'rond' | 'druppel' | 'diamant';
  /** Barcode, where the brand page states it but the address does not hold it. */
  ean?: string;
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
const BULLPADEL = 'https://www.bullpadel.com/gb';
const BULLPADEL_ES = 'https://www.bullpadel.com/es';
const BABOLAT = 'https://www.babolat.com/be/fr';
const OXDOG = 'https://oxdogpadel.com/en-eu/products';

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
  { slug: 'bullpadel-hack-05-27', brand: 'Bullpadel', name: 'Hack 05 27', url: `${BULLPADEL}/6828-pala-bullpadel-hack-05-27.html`, checked: '2026-12-29', year: 2027, shape: 'diamant', weight: [365, 375], price: 349.99, ean: '8447552114687' },
  { slug: 'bullpadel-hack-05-comfort-27', brand: 'Bullpadel', name: 'Hack 05 Comfort 27', url: `${BULLPADEL}/6830-pala-bullpadel-hack-05-cmf-27.html`, checked: '2026-12-29', year: 2027, shape: 'diamant', weight: [360, 370], price: 259.99, ean: '8447552114724' },
  { slug: 'bullpadel-hack-05-hybrid-27', brand: 'Bullpadel', name: 'Hack 05 Hybrid 27', url: `${BULLPADEL}/6829-pala-bullpadel-hack-05-hybrid-27.html`, checked: '2026-12-29', year: 2027, weight: [365, 375], price: 349.99 },
  { slug: 'bullpadel-vertex-05-27', brand: 'Bullpadel', name: 'Vertex 05 27', url: `${BULLPADEL}/6831-pala-bullpadel-vertex-05-27.html`, checked: '2026-12-29', year: 2027, shape: 'diamant', weight: [365, 375], price: 349.99 },
  { slug: 'bullpadel-vertex-05-hybrid-27', brand: 'Bullpadel', name: 'Vertex 05 Hybrid 27', url: `${BULLPADEL}/6832-pala-bullpadel-vertex-05-hybrid-27.html`, checked: '2026-12-29', year: 2027, weight: [365, 375], price: 349.99, ean: '8447552114748' },
  { slug: 'bullpadel-neuron-02-27', brand: 'Bullpadel', name: 'Neuron 02 27', url: `${BULLPADEL}/6836-pala-bullpadel-neuron-27.html`, checked: '2026-12-29', year: 2027, weight: [365, 375], price: 339.99, ean: '8447552114823' },
  { slug: 'bullpadel-neuron-02-edge-27', brand: 'Bullpadel', name: 'Neuron 02 Edge 27', url: `${BULLPADEL}/6837-pala-bullpadel-neuron-02-edge-27.html`, checked: '2026-12-29', year: 2027, weight: [365, 375], price: 339.99, ean: '8447552114861' },
  { slug: 'bullpadel-neuron-02-comfort-27', brand: 'Bullpadel', name: 'Neuron 02 Comfort 27', url: `${BULLPADEL}/6838-pala-bullpadel-neuron-02-cmf-27.html`, checked: '2026-12-29', year: 2027, weight: [360, 370], price: 259.99, ean: '8447552114847' },
  { slug: 'bullpadel-elite-02-27', brand: 'Bullpadel', name: 'Elite 02 27', url: `${BULLPADEL}/6843-pala-bullpadel-elite-02-27.html`, checked: '2026-12-29', year: 2027, weight: [350, 360], price: 294.99, ean: '8447552114960' },
  { slug: 'bullpadel-flow-27', brand: 'Bullpadel', name: 'Flow 27', url: `${BULLPADEL}/6842-pala-bullpadel-flow-27.html`, checked: '2026-12-29', year: 2027, shape: 'diamant', weight: [350, 360], price: 269.99, ean: '8447552114946' },
  { slug: 'bullpadel-icon-27', brand: 'Bullpadel', name: 'Icon 27', url: `${BULLPADEL}/6841-pala-bullpadel-icon-27.html`, checked: '2026-12-29', year: 2027, shape: 'diamant', weight: [370, 375], price: 274.99, ean: '8447552114922' },
  { slug: 'bullpadel-hack-04-26', brand: 'Bullpadel', name: 'Hack 04 26', url: `${BULLPADEL}/5674-racket-bullpadel-hack-04-26.html`, checked: '2026-12-29', year: 2026, shape: 'diamant', weight: [365, 375], price: 319.99, ean: '8445402973934' },
  { slug: 'bullpadel-wonder-27', brand: 'Bullpadel', name: 'Wonder 27', url: `${BULLPADEL_ES}/6844-pala-bullpadel-wonder-27.html`, checked: '2026-12-29', year: 2027, weight: [350, 360], price: 284.99, ean: '8447552115004' },
  { slug: 'babolat-counter-veron-2-6', brand: 'Babolat', name: 'Counter Veron 2.6', url: `${BABOLAT}/counter-veron-2.6/150181.html`, checked: '2026-10-26', shape: 'rond', balance: 'hoog', weight: [355, 375], price: 240 },
  { slug: 'babolat-counter-viper-2-6', brand: 'Babolat', name: 'Counter Viper 2.6', url: `${BABOLAT}/counter-viper-2.6/150177.html`, checked: '2026-12-29', shape: 'rond', balance: 'hoog', weight: [355, 375], price: 320 },
  { slug: 'babolat-counter-vertuo-2-6', brand: 'Babolat', name: 'Counter Vertuo 2.6', url: `${BABOLAT}/counter-vertuo-2.6/150185.html`, checked: '2026-12-29', shape: 'rond', balance: 'midden', weight: [340, 360], price: 180 },
  { slug: 'babolat-counter-origin', brand: 'Babolat', name: 'Counter Origin', url: `${BABOLAT}/counter-origin/150154.html`, checked: '2026-12-29', shape: 'rond', balance: 'laag', weight: [345, 365], price: 99 },
  { slug: 'babolat-air-origin', brand: 'Babolat', name: 'Air Origin', url: `${BABOLAT}/air-origin/150153.html`, checked: '2026-12-29', shape: 'druppel', balance: 'midden', weight: [335, 355], price: 120 },
  { slug: 'babolat-air-veron-2-6', brand: 'Babolat', name: 'Air Veron 2.6', url: `${BABOLAT}/air-veron-2.6/150180.html`, checked: '2026-12-29', shape: 'druppel', balance: 'midden', weight: [345, 365], price: 240 },
  { slug: 'babolat-air-viper-2-6', brand: 'Babolat', name: 'Air Viper 2.6', url: `${BABOLAT}/air-viper-2.6/150176.html`, checked: '2026-12-29', shape: 'druppel', balance: 'midden', weight: [345, 365], price: 320 },
  { slug: 'babolat-technical-veron-3-0', brand: 'Babolat', name: 'Technical Veron 3.0', url: `${BABOLAT}/technical-veron-3.0/150183.html`, checked: '2026-12-29', shape: 'diamant', balance: 'hoog', weight: [350, 370], price: 220 },
  { slug: 'babolat-technical-viper-3-0', brand: 'Babolat', name: 'Technical Viper 3.0', url: `${BABOLAT}/technical-viper-3.0/150175.html`, checked: '2026-12-29', shape: 'diamant', balance: 'hoog', weight: [360, 380], price: 370 },
  { slug: 'babolat-veron-juan-lebron-3-1', brand: 'Babolat', name: 'Veron Juan Lebrón 3.1', url: `${BABOLAT}/veron-juan-lebron-3.1/150197.html`, checked: '2026-12-29', shape: 'diamant', balance: 'hoog', weight: [350, 370], price: 250 },
  { slug: 'oxdog-ultimate-max-light-2027', brand: 'Oxdog', name: 'Ultimate Max Light 2027', url: `${OXDOG}/ultimate-max-light`, checked: '2026-12-29', year: 2027, shape: 'diamant', balance: 'hoog', weight: [350, 350], price: 349 },
  { slug: 'oxdog-ultimate-pro-light-2027', brand: 'Oxdog', name: 'Ultimate Pro Light 2027', url: `${OXDOG}/ultimate-pro-light-2027`, checked: '2026-12-29', year: 2027, shape: 'diamant', balance: 'hoog', weight: [350, 350], price: 319 },
  { slug: 'oxdog-ultimate-tour-x-2027', brand: 'Oxdog', name: 'Ultimate Tour X 2027', url: `${OXDOG}/ultimate-tour-x-2027`, checked: '2026-12-29', year: 2027, shape: 'diamant', balance: 'midden', weight: [355, 355], price: 259 },
  { slug: 'oxdog-ultimate-nxt-gen-2027', brand: 'Oxdog', name: 'Ultimate Nxt-Gen 2027', url: `${OXDOG}/ultimate-nxt-gen-2027`, checked: '2026-12-29', year: 2027, shape: 'diamant', balance: 'midden', weight: [345, 345], price: 179 },
  { slug: 'oxdog-ultimate-court', brand: 'Oxdog', name: 'Ultimate Court', url: `${OXDOG}/pala-ultimate-court`, checked: '2026-11-11', shape: 'diamant', balance: 'midden', weight: [365, 365], price: 130 },
  { slug: 'oxdog-hyper-tour-x-2-0-2027', brand: 'Oxdog', name: 'Hyper Tour X 2.0 2027', url: `${OXDOG}/hypertour-x-2-0-2027`, checked: '2026-12-29', year: 2027, shape: 'druppel', balance: 'midden', weight: [365, 365], price: 249 },
  { slug: 'oxdog-pure-tour-x-2027', brand: 'Oxdog', name: 'Pure Tour X 2027', url: `${OXDOG}/pure-tour-x-2027`, checked: '2026-12-29', year: 2027, balance: 'midden', weight: [365, 365], price: 249 },
  { slug: 'head-coello-pro-2026', brand: 'HEAD', name: 'Coello Pro 2026', url: `${HEAD}/coello-pro-2026-225036`, checked: '2026-12-29', year: 2026, balance: 'hoog', weight: [370, 370], price: 350 },
  { slug: 'head-coello-motion-2026', brand: 'HEAD', name: 'Coello Motion 2026', url: `${HEAD}/coello-motion-2026-225046`, checked: '2026-12-29', year: 2026, balance: 'hoog', weight: [360, 360], price: 350 },
  { slug: 'head-coello-team-2026', brand: 'HEAD', name: 'Coello Team 2026', url: `${HEAD}/coello-team-2026-225056`, checked: '2026-12-29', year: 2026, balance: 'hoog', weight: [360, 360], price: 220 },
  { slug: 'head-speed-pro-2027', brand: 'HEAD', name: 'Speed Pro 2027', url: `${HEAD}/speed-pro-2027-221067`, checked: '2026-12-29', year: 2027, shape: 'druppel', balance: 'midden', weight: [360, 360], price: 280 },
  { slug: 'head-speed-motion-2027', brand: 'HEAD', name: 'Speed Motion 2027', url: `${HEAD}/speed-motion-2027-221077`, checked: '2026-12-29', year: 2027, shape: 'druppel', balance: 'midden', weight: [360, 360], price: 240 },
  { slug: 'head-speed-evo-2027', brand: 'HEAD', name: 'Speed Evo 2027', url: `${HEAD}/speed-evo-2027-226407`, checked: '2026-12-29', year: 2027, shape: 'druppel', balance: 'midden', weight: [355, 355], price: 100 },
];

function toRacket(s: Spec): unknown {
  const source = { kind: 'brand-website', url: s.url, lastVerifiedAt: s.checked };
  const known = <T>(value: T) => ({ status: 'confirmed', value, source });
  const priceSource = { kind: 'brand-website', url: s.priceUrl ?? s.url, lastVerifiedAt: s.priceChecked ?? s.checked };
  return {
    slug: s.slug,
    brand: s.brand,
    name: s.name,
    modelYear: s.year ? known(s.year) : { status: 'unknown' },
    shape: s.shape ? known(s.shape) : { status: 'unknown' },
    balance: s.balance ? known(s.balance) : { status: 'unknown' },
    weightG: known({ min: s.weight[0], max: s.weight[1] }),
    listPriceEur: { status: 'confirmed', value: s.price, source: priceSource },
    model: s.model,
    // Mostly part of the address of the brand's product page.
    ean: s.ean ?? s.url.match(/-(\d{13})\.html$/)?.[1],
    articleCode: s.brand === 'HEAD' ? s.url.match(/-(\d{6})$/)?.[1] : undefined,
  };
}

export const RACKETS: readonly Racket[] = SPECS.map((s) => racketSchema.parse(toRacket(s)));

export function getRacket(slug: string): Racket | undefined {
  return RACKETS.find((r) => r.slug === slug);
}
