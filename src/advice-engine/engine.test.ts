import { describe, expect, it } from 'vitest';
import { advise, passesHardFilters } from './engine';
import { confirmed, fixture, unknown } from './testFixtures';

describe('hard filters', () => {
  it('keeps a diamond racket away from a beginner, but only when the shape is confirmed', () => {
    const diamond = fixture({ shape: confirmed('diamant') });
    const unknownShape = fixture({ shape: unknown });
    expect(passesHardFilters(diamond, { level: 'beginner', style: 'allround' })).toBe(false);
    expect(passesHardFilters(unknownShape, { level: 'beginner', style: 'allround' })).toBe(true);
    expect(passesHardFilters(diamond, { level: 'wedstrijd', style: 'kracht' })).toBe(true);
  });

  it('excludes a known price above the budget and never excludes an unknown price', () => {
    expect(passesHardFilters(fixture(), { level: 'gevorderd', style: 'allround', maxBudgetEur: 100 })).toBe(false);
    expect(passesHardFilters(fixture({ listPriceEur: unknown }), { level: 'gevorderd', style: 'allround', maxBudgetEur: 100 })).toBe(true);
  });

  it('excludes an unavailable racket', () => {
    expect(passesHardFilters(fixture({ available: false }), { level: 'gevorderd', style: 'allround' })).toBe(false);
  });
});

describe('advise', () => {
  it('gives at least two reasons and the rule set version', () => {
    const result = advise([fixture()], { level: 'gevorderd', style: 'allround' });
    expect(result.ruleSetVersion).toBe('racket-v0.2');
    expect(result.results).toHaveLength(1);
    expect(result.results[0]?.reasons.length).toBeGreaterThanOrEqual(2);
  });

  it('never counts unknown properties as a match', () => {
    const thin = fixture({ shape: unknown, balance: unknown, listPriceEur: unknown });
    const result = advise([thin], { level: 'gevorderd', style: 'allround' });
    expect(result.results).toHaveLength(0);
    expect(result.note).toMatch(/te weinig bevestigde gegevens/);
  });

  it('says so honestly when nothing passes, without loosening a hard filter', () => {
    const result = advise([fixture()], { level: 'gevorderd', style: 'allround', maxBudgetEur: 50 });
    expect(result.results).toHaveLength(0);
    expect(result.note).toMatch(/versoepelen geen voorwaarden/);
  });

  it('gives a beginner a light round racket with two reasons', () => {
    const light = fixture({ shape: confirmed('rond'), balance: unknown, weightG: confirmed({ min: 350, max: 360 }) });
    const result = advise([light], { level: 'beginner', style: 'allround' });
    expect(result.results[0]?.reasons.map((r) => r.code)).toEqual(['shape-suits-level', 'weight-moderate']);
  });

  it('ranks the better style match first and breaks ties by slug', () => {
    const round = fixture({ slug: 'a', shape: confirmed('rond'), balance: confirmed('laag') });
    const drop = fixture({ slug: 'b' });
    const result = advise([drop, round], { level: 'gevorderd', style: 'controle' });
    expect(result.results[0]?.racket.slug).toBe('a');
  });
});
