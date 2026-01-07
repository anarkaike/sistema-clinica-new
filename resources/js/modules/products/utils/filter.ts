import type { Product } from '../domain/model';

export function productMatches(entity: Product, term?: string): boolean {
  const t = term?.trim().toLowerCase() ?? '';
  if (!t) return true;
  return JSON.stringify(entity).toLowerCase().includes(t);
}

export function applyProductFilters(list: Product[], term?: string): Product[] {
  return list.filter((item) => productMatches(item, term));
}
