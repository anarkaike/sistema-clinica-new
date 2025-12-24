import { createEntityApi } from '@common/api/entityApiFactory'
import { BusinessUnitHourSchema, CreateBusinessUnitHourInput, UpdateBusinessUnitHourInput } from '../domain/validation'

const api = createEntityApi({
  basePath: '/business-unit-hours',
  syncPath: '/v1/business-unit-hours/sync',
  normalizeListItem: (e: any, business_id: number) => BusinessUnitHourSchema.parse({ id: e?.id ?? e?.business_unit_hour_id, ...e }),
  normalizeById: (e: any, business_id: number) => BusinessUnitHourSchema.parse({ id: e?.id ?? e?.business_unit_hour_id, ...e })
})

export async function listBusinessUnitHours(params: { business_id: number; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
  const { items, meta } = await api.list(params)
  return { business_unit_hours: items, meta }
}

export async function listBusinessUnitHoursNoCache(params: { business_id: number; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
  const { items, meta } = await api.listNoCache(params)
  return { business_unit_hours: items, meta }
}

export async function getBusinessUnitHourById(business_id: number, id: number) {
  return await api.getById(business_id, id)
}

export async function createBusinessUnitHour(payload: any) {
  const parsed = CreateBusinessUnitHourInput.parse(payload)
  const data = await api.create(parsed)
  return BusinessUnitHourSchema.parse({ ...data })
}

export async function updateBusinessUnitHour(id: number, payload: any) {
  const parsed = UpdateBusinessUnitHourInput.parse(payload)
  const data = await api.update(id, parsed)
  return BusinessUnitHourSchema.parse({ ...data })
}

export async function removeBusinessUnitHour(id: number) {
  return await api.remove(id)
}

export async function syncDelta(params: { business_id: number; updated_since?: string; exclude_ids?: number[] }) {
  return await api.syncDelta(params)
}


