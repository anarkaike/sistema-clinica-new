import { getLookupsByType } from './data/api'
import { toOptions } from './mappers'

const entityFieldToType: Record<string, Record<string, string>> = {
  users: { status: 'user_status' },
  services: { status: 'service_status' },
  appointments: { status: 'appointment_status' },
  patients: { origin: 'patient_origin' }
}

export async function getEntityFieldOptions(entity: string, field: string, idMode: 'id' | 'value' = 'id') {
  const type = entityFieldToType?.[entity]?.[field]
  const rows = type
    ? await getLookupsByType(type, { onlyActive: true, sort: 'display_order' })
    : []
  return toOptions(rows, idMode)
}
