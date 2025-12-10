export const servicePackagesKeys = {
  list: (businessId: number, q: Record<string, any>) => ['business', businessId, 'service_packages', 'list', q] as const,
  byId: (businessId: number, id: number) => ['business', businessId, 'service_packages', 'byId', id] as const,
  summary: (businessId: number, q: Record<string, any>) => ['business', businessId, 'service_packages', 'summary', { search: q?.search || '', filters: q?.filters || {} }] as const
}
export { keyToString } from '../../../utils/keys'
