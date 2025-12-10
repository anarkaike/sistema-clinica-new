import { useLookupsByType } from '../../lookups/data/queries'
import { getLookupsByType } from '../../lookups/data/api'
import { toOptions } from '../../lookups/mappers'

export async function getServiceStatusOptions(idMode: 'id' | 'value' = 'id') {
  const rows = await getLookupsByType('service_status', { onlyActive: true, sort: 'display_order' })
  return toOptions(rows, idMode)
}

export function useServiceStatusOptions(idMode: 'id' | 'value' = 'id') {
  return useLookupsByType('service_status', { onlyActive: true, sort: 'display_order', idMode })
}
