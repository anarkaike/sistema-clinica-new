export const servicesKeys = {
  list: (businessId: number, q: Record<string, any>) => ['business', businessId, 'services', 'list', q] as const,
  byId: (businessId: number, id: number) => ['business', businessId, 'services', 'byId', id] as const,
  summary: (businessId: number, q: Record<string, any>) => ['business', businessId, 'services', 'summary', { search: q?.search || '', filters: q?.filters || {} }] as const
}
export function keyToString(key: readonly unknown[]) { return JSON.stringify(key) }
