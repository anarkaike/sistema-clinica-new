import { describe, it, expect } from 'vitest';
import { applyProductFilters, productMatches } from '../filter';

describe('Product filters', () => {
  const sample = { product_id: 1 } as any;

  it('matches empty term', () => {
    expect(productMatches(sample, '')).toBe(true);
  });

  it('filters list', () => {
    const result = applyProductFilters([sample], '1');
    expect(result.length).toBe(1);
  });
});
