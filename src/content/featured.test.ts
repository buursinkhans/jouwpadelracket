import { describe, expect, it } from 'vitest';
import { getRacket } from '@/catalog/rackets';
import type { Racket } from '@/catalog/schema';
import { FEATURED } from './featured';

const value = <T>(p: { status: 'confirmed'; value: T } | { status: 'unknown' }): T | null =>
  p.status === 'confirmed' ? p.value : null;

const CLAIMS: Record<(typeof FEATURED)[number]['label'], (r: Racket) => boolean> = {
  'Instappen voor weinig': (r) => value(r.shape) === 'rond' && (value(r.listPriceEur) ?? Infinity) <= 100,
  'Voor controle': (r) => value(r.shape) === 'rond' && value(r.balance) === 'midden',
  'Van alles wat': (r) => value(r.shape) === 'druppel' && value(r.balance) === 'laag',
  'Voor kracht': (r) => value(r.shape) === 'diamant' && value(r.balance) === 'hoog',
  'Nieuw: 2027': (r) => value(r.modelYear) === 2027,
};

describe('featured rackets', () => {
  it.each(FEATURED)('$slug exists, is available and supports its label', ({ slug, label }) => {
    const racket = getRacket(slug);
    expect(racket?.available).toBe(true);
    expect(CLAIMS[label](racket!)).toBe(true);
  });

  it('shows each model once', () => {
    const models = FEATURED.map((f) => getRacket(f.slug)?.model ?? f.slug);
    expect(new Set(models).size).toBe(FEATURED.length);
  });
});
