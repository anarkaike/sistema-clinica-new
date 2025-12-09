export const usersKeys = {
  list: (businessId: number, q: Record<string, any>) => ['business', businessId, 'users', 'list', q] as const,
  byId: (businessId: number, id: number) => ['business', businessId, 'users', 'byId', id] as const,
  summary: (businessId: number, q: Record<string, any>) => ['business', businessId, 'users', 'summary', { search: q?.search || '', filters: q?.filters || {} }] as const
}

export function keyToString(key: readonly unknown[]) {
  return JSON.stringify(key)
}
