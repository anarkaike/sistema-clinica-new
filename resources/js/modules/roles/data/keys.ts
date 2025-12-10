export const rolesKeys = {
  list: (businessId: number, q: Record<string, any>) => ['business', businessId, 'roles', 'list', q] as const,
  byId: (businessId: number, id: number) => ['business', businessId, 'roles', 'byId', id] as const,
  summary: (businessId: number, q: Record<string, any>) => ['business', businessId, 'roles', 'summary', { search: q?.search || '', filters: q?.filters || {} }] as const
}
export { keyToString } from '../../../utils/keys'
