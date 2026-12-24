import { describe, expect, it } from 'vitest';
import { ARTICLES } from './articles';

describe('articles', () => {
  it('answers the main question within the first 80 words and has sources and unique slugs', () => {
    expect(new Set(ARTICLES.map((a) => a.slug)).size).toBe(ARTICLES.length);
    for (const a of ARTICLES) {
      expect(a.intro.split(/\s+/).length).toBeLessThanOrEqual(80);
      expect(a.sources.length).toBeGreaterThan(0);
      expect(`${a.title} ${a.intro}`).not.toMatch(/!|—|–/);
    }
  });
});
