import { createEntityApi } from '@common/api/entityApiFactory'
import { BusinessUnitSchema, CreateBusinessUnitInput, UpdateBusinessUnitInput } from '../domain/validation'

const api = createEntityApi({
  basePath: '/business-units',
  syncPath: '/v1/business-units/sync',
  normalizeListItem: (e: any, business_id: number) => BusinessUnitSchema.parse({ id: e?.id ?? e?.business_unit_id, business_id, ...e }),
  normalizeById: (e: any, business_id: number) => BusinessUnitSchema.parse({ id: e?.id ?? e?.business_unit_id, business_id, ...e })
})

export async function listBusinessUnits(params: { business_id: number; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
  const { items, meta } = await api.list(params)
  return { business_units: items, meta }
}

export async function listBusinessUnitsNoCache(params: { business_id: number; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
  const { items, meta } = await api.listNoCache(params)
  return { business_units: items, meta }
}

export async function getBusinessUnitById(business_id: number, id: number) {
  return await api.getById(business_id, id)
}

export async function createBusinessUnit(payload: any) {
  const parsed = CreateBusinessUnitInput.parse(payload)
  const data = await api.create(parsed)
  return BusinessUnitSchema.parse({ business_id: parsed.business_id, ...data })
}

export async function updateBusinessUnit(id: number, payload: any) {
  const parsed = UpdateBusinessUnitInput.parse(payload)
  const data = await api.update(id, parsed)
  return BusinessUnitSchema.parse({ ...data })
}

export async function removeBusinessUnit(id: number) {
  return await api.remove(id)
}

export async function syncDelta(params: { business_id: number; updated_since?: string; exclude_ids?: number[] }) {
  return await api.syncDelta(params)
}


