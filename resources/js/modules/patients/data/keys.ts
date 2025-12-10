export const patientsKeys = {
  list: (businessId: number, q: Record<string, any>) => ['business', businessId, 'patients', 'list', q] as const,
  byId: (businessId: number, id: number) => ['business', businessId, 'patients', 'byId', id] as const,
  summary: (businessId: number, q: Record<string, any>) => ['business', businessId, 'patients', 'summary', { search: q?.search || '', filters: q?.filters || {} }] as const
}
export { keyToString } from '../../../utils/keys'
