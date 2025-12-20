import { createEntityApi } from '../../../common/api/entityApiFactory'
import { getEntityFieldOptions } from '../../lookups/entity'
import { transformServiceFilters } from '../utils/filter'

const api = createEntityApi({
  basePath: '/v1/services',
  syncPath: '/v1/services/sync',
  normalizeListItem: (e: any, business_id: number) => ({ id: e?.id ?? e?.service_id, business_id, ...e }),
  normalizeById: (e: any, business_id: number) => ({ business_id, id: e?.id ?? e?.service_id, ...e })
})

export async function listServices(params: { business_id: number; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
  const transformedFilters = params.filters ? transformServiceFilters(params.filters) : undefined
  const { items, meta } = await api.list({ ...params, filters: transformedFilters })
  return { services: items, meta }
}

export async function listServicesNoCache(params: { business_id: number; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
  const transformedFilters = params.filters ? transformServiceFilters(params.filters) : undefined
  const { items, meta } = await api.listNoCache({ ...params, filters: transformedFilters })
  return { services: items, meta }
}

export async function getServiceById(businessId: number, id: number) {
  return await api.getById(businessId, id)
}

export async function createService(payload: any) {
  return await api.create(payload)
}

export async function updateService(id: number, payload: any) {
  return await api.update(id, payload)
}

export async function removeService(id: number) {
  return await api.remove(id)
}

export async function syncDelta(params: { business_id: number; updated_since?: string; exclude_ids?: number[] }) {
  return await api.syncDelta(params)
}

export async function getServiceFieldOptions(field: string, idMode: 'id' | 'value' = 'id') {
  return await getEntityFieldOptions('services', field, idMode)
}
