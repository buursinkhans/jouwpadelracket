import '@/lib/zodSetup';
import { z } from 'zod';
import { RETAILERS, SHIPPING, type RetailerId } from '@/lib/retailers';
import data from './offers.json';

/** Shop offers written by `npm run feed:import`. Empty until a partner programme is approved for this site. */
const offerSchema = z.object({
  racket: z.string(),
  retailer: z.enum(Object.keys(RETAILERS) as [RetailerId, ...RetailerId[]]),
  url: z.string().url().startsWith('https://'),
  priceEur: z.number().positive(),
  inStock: z.boolean(),
  readAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});
export type Offer = z.infer<typeof offerSchema>;

export const OFFERS: readonly Offer[] = z.array(offerSchema).parse(data);

/** Older prices lose their amount; only the button stays. */
export const MAX_PRICE_AGE_DAYS = 14;

export function isPriceFresh(offer: Offer, now: Date): boolean {
  const age = (Date.parse(now.toISOString().slice(0, 10)) - Date.parse(offer.readAt)) / 86_400_000;
  return age >= -1 && age <= MAX_PRICE_AGE_DAYS;
}

export const shippingEur = (offer: Offer): number | null => SHIPPING[offer.retailer]?.eur ?? null;

/**
 * The shops to show for one racket: only approved programmes. Current prices first, lowest total on top
 * (unknown shipping counts as 0 and says so on the page), then by name. Never by commission.
 */
export function offersFor(
  slug: string,
  now: Date,
  offers: readonly Offer[] = OFFERS,
  approved: (id: RetailerId) => boolean = (id) => RETAILERS[id].approvedForThisSite,
): Offer[] {
  const total = (o: Offer) => (isPriceFresh(o, now) ? o.priceEur + (shippingEur(o) ?? 0) : Number.MAX_SAFE_INTEGER);
  return offers
    .filter((o) => o.racket === slug && approved(o.retailer))
    .sort((a, b) => total(a) - total(b) || RETAILERS[a.retailer].name.localeCompare(RETAILERS[b.retailer].name));
}
