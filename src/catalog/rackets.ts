import { racketSchema, type Racket } from './schema';

/**
 * The catalogue. Empty on purpose until rackets are entered from the brand sites or a shop feed with a
 * source and date per property (docs/source-policy.md). Never add a racket here without a source.
 */
const RAW: unknown[] = [];

export const RACKETS: readonly Racket[] = RAW.map((r) => racketSchema.parse(r));

export function getRacket(slug: string): Racket | undefined {
  return RACKETS.find((r) => r.slug === slug);
}
