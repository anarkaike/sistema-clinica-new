import { createEntityApi } from '@common/api/entityApiFactory'
import { ServicePackageSchema } from '../domain/validation'
import { transformServicePackageFilters } from '../utils/filter'

const api = createEntityApi({
  basePath: '/v1/service-packages',
  syncPath: '/v1/service-packages/sync',
  normalizeListItem: (e: any, business_id: number) => ServicePackageSchema.parse({ id: e?.id ?? e?.service_package_id, business_id, ...e }),
  normalizeById: (e: any, business_id: number) => ServicePackageSchema.parse({ id: e?.id ?? e?.service_package_id, business_id, ...e })
})

export async function listServicePackages(params: { business_id: number; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
  const transformedFilters = params.filters ? transformServicePackageFilters(params.filters) : undefined
  const { items, meta } = await api.list({ ...params, filters: transformedFilters })
  return { service_packages: items, meta }
}

export async function listServicePackagesNoCache(params: { business_id: number; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
  const transformedFilters = params.filters ? transformServicePackageFilters(params.filters) : undefined
  const { items, meta } = await api.listNoCache({ ...params, filters: transformedFilters })
  return { service_packages: items, meta }
}

export async function getServicePackageById(business_id: number, id: number) { return await api.getById(business_id, id) }
export async function createServicePackage(payload: any) { return await api.create(payload) }
export async function updateServicePackage(id: number, payload: any) { return await api.update(id, payload) }
export async function removeServicePackage(id: number) { return await api.remove(id) }
export async function syncDelta(params: { business_id: number; updated_since?: string; exclude_ids?: number[] }) { return await api.syncDelta(params) }
