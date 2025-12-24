import { useLookupsByType } from '@modules/lookups/data/queries'
import { getLookupsByType } from '@modules/lookups/data/api'
import { toOptions } from '@modules/lookups/mappers'

export async function getAppointmentStatusOptions(idMode: 'id' | 'value' = 'id') {
  const rows = await getLookupsByType('appointment_status', { onlyActive: true, sort: 'display_order' })
  return toOptions(rows, idMode)
}

export function useAppointmentStatusOptions(idMode: 'id' | 'value' = 'id') {
  return useLookupsByType('appointment_status', { onlyActive: true, sort: 'display_order', idMode })
}
