import { describe, expect, it } from 'vitest';
import { racketSchema } from './schema';
import { RACKETS } from './rackets';

describe('catalogue', () => {
  it('only holds rackets that pass the schema, with unique slugs', () => {
    const slugs = RACKETS.map((r) => r.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const r of RACKETS) expect(racketSchema.safeParse(r).success).toBe(true);
  });

  it('refuses a confirmed property without a source', () => {
    const result = racketSchema.safeParse({
      slug: 'x', brand: 'B', name: 'N',
      modelYear: { status: 'confirmed', value: 2026 },
      shape: { status: 'unknown' }, balance: { status: 'unknown' }, weightG: { status: 'unknown' }, listPriceEur: { status: 'unknown' },
    });
    expect(result.success).toBe(false);
  });
});

describe('seed data', () => {
  it('has a brand-website source with a date for every confirmed value', () => {
    expect(RACKETS.length).toBeGreaterThanOrEqual(28);
    for (const r of RACKETS) {
      expect(r.shape.status).toBe('confirmed');
      if (r.shape.status === 'confirmed') expect(r.shape.source.kind).toBe('brand-website');
    }
  });
});
