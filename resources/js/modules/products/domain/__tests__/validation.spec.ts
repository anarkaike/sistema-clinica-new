import { describe, it, expect } from 'vitest';
import { ProductSchema, CreateProductSchema, UpdateProductSchema } from '../validation';

describe('Product validation', () => {
  it('accepts minimal create payload', () => {
    expect(() => CreateProductSchema.parse({})).not.toThrow();
  });

  it('accepts partial update payload', () => {
    expect(() => UpdateProductSchema.parse({})).not.toThrow();
  });

  it('accepts full entity payload', () => {
    expect(() => ProductSchema.parse({})).not.toThrow();
  });
});
