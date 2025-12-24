import { useLookupsByType } from '@modules/lookups/data/queries'
import { getLookupsByType } from '@modules/lookups/data/api'
import { toOptions } from '@modules/lookups/mappers'

export async function getUserStatusOptions(idMode: 'id' | 'value' = 'id') {
  const rows = await getLookupsByType('user_status', { onlyActive: true, sort: 'display_order' })
  return toOptions(rows, idMode)
}

export function useUserStatusOptions(idMode: 'id' | 'value' = 'id') {
  return useLookupsByType('user_status', { onlyActive: true, sort: 'display_order', idMode })
}
