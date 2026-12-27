import '@/lib/zodSetup';
import { z } from 'zod';

/** Where a value comes from (docs/source-policy.md): brand site first, then a shop, then an editorial estimate. */
export const sourceSchema = z.object({
  kind: z.enum(['brand-website', 'partner-shop', 'editorial-estimate']),
  url: z.string().url(),
  /** ISO date (YYYY-MM-DD) on which the value was last checked against the source. */
  lastVerifiedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});
export type Source = z.infer<typeof sourceSchema>;

/** A property is either confirmed with a source or unknown. Unknown is never "average" and never raises a match. */
function property<T extends z.ZodType>(value: T) {
  return z.discriminatedUnion('status', [
    z.object({ status: z.literal('confirmed'), value, source: sourceSchema }),
    z.object({ status: z.literal('unknown') }),
  ]);
}

export const SHAPES = ['rond', 'druppel', 'diamant'] as const;
export const BALANCES = ['laag', 'midden', 'hoog'] as const;

export const racketSchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  brand: z.string().min(1),
  name: z.string().min(1),
  /** Model year; the same model of another year is another racket. */
  modelYear: property(z.number().int().min(2015).max(2035)),
  shape: property(z.enum(SHAPES)),
  balance: property(z.enum(BALANCES)),
  weightG: property(z.object({ min: z.number().int().min(300).max(420), max: z.number().int().min(300).max(420) })),
  /** Manufacturer's recommended price in euros; shown only as "richtprijs" with source and date. */
  listPriceEur: property(z.number().positive()),
  /** Barcode and manufacturer's article code as the brand page states them; used to link shop feeds. */
  ean: z.string().regex(/^\d{13}$/).optional(),
  articleCode: z.string().optional(),
  /** Shared by colour variants of one model; the advice shows each model once. */
  model: z.string().optional(),
  available: z.boolean().default(true),
});
export type Racket = z.infer<typeof racketSchema>;
