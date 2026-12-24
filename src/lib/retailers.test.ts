import { describe, expect, it } from 'vitest';
import { RETAILERS, activeRetailers } from './retailers';

describe('retailers', () => {
  it('lists the seven partner shops', () => {
    expect(Object.keys(RETAILERS)).toHaveLength(7);
  });
  it('shows no shop until its programme is approved for this site', () => {
    expect(activeRetailers()).toEqual([]);
  });
});
