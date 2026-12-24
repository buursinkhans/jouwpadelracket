import { racketSchema, type Racket } from '@/catalog/schema';

const source = { kind: 'brand-website', url: 'https://example.com/spec', lastVerifiedAt: '2026-12-24' } as const;

/** Fictional rackets for tests only; never shown on the site. */
export function fixture(overrides: Record<string, unknown> = {}): Racket {
  return racketSchema.parse({
    slug: 'test-racket',
    brand: 'Testmerk',
    name: 'Testracket',
    modelYear: { status: 'confirmed', value: 2026, source },
    shape: { status: 'confirmed', value: 'druppel', source },
    balance: { status: 'confirmed', value: 'midden', source },
    weightG: { status: 'confirmed', value: { min: 360, max: 370 }, source },
    listPriceEur: { status: 'confirmed', value: 150, source },
    ...overrides,
  });
}

export const confirmed = (value: unknown) => ({ status: 'confirmed', value, source });
export const unknown = { status: 'unknown' } as const;
