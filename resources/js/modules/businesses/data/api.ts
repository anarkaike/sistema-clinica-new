import { createEntityApi } from '@common/api/entityApiFactory'
import { BusinessSchema, CreateBusinessInput, UpdateBusinessInput } from '../domain/model'

const api = createEntityApi({
  basePath: '/v1/businesses',
  syncPath: '/v1/businesses/sync',
  normalizeListItem: (e: any) => BusinessSchema.parse({ id: e?.id ?? e?.business_id, ...e }),
  normalizeById: (e: any) => BusinessSchema.parse({ id: e?.id ?? e?.business_id, ...e })
})

export async function listBusinesses(params: { search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
  const { items, meta } = await api.list(params)
  return { businesses: items, meta }
}

export async function getBusinessById(id: number) {
  return await api.getById(id)
}

export async function createBusiness(payload: any) {
  const parsed = CreateBusinessInput.parse(payload)
  const data = await api.create(parsed)
  return BusinessSchema.parse({ ...data })
}

export async function updateBusiness(id: number, payload: any) {
  const parsed = UpdateBusinessInput.parse(payload)
  const data = await api.update(id, parsed)
  return BusinessSchema.parse({ ...data })
}

export async function removeBusiness(id: number) {
  return await api.remove(id)
}

export async function syncDelta(params: { updated_since?: string; exclude_ids?: number[] }) {
  return await api.syncDelta(params)
}
