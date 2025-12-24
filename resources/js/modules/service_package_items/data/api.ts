import { createEntityApi } from '@common/api/entityApiFactory'
import { ServicePackageItemSchema } from '../domain/validation'

const api = createEntityApi({
  basePath: '/v1/service-package-items',
  syncPath: '/v1/service-package-items/sync',
  normalizeListItem: (e: any, business_id: number) => ServicePackageItemSchema.parse({ 
    id: e?.id ?? e?.service_package_item_id, 
    business_id, 
    ...e 
  }),
  normalizeById: (e: any, business_id: number) => ServicePackageItemSchema.parse({ 
    id: e?.id ?? e?.service_package_item_id, 
    business_id, 
    ...e 
  })
})

export async function listServicePackageItems(params: { business_id: number; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
  const { items, meta } = await api.list(params)
  return { service_package_items: items, meta }
}

export async function listServicePackageItemsNoCache(params: { business_id: number; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
  const { items, meta } = await api.listNoCache(params)
  return { service_package_items: items, meta }
}

export async function getServicePackageItemById(business_id: number, id: number) { 
  return await api.getById(business_id, id) 
}

export async function createServicePackageItem(payload: any) { 
  return await api.create(payload) 
}

export async function updateServicePackageItem(id: number, payload: any) { 
  return await api.update(id, payload) 
}

export async function removeServicePackageItem(id: number) { 
  return await api.remove(id) 
}

export async function syncDelta(params: { business_id: number; updated_since?: string; exclude_ids?: number[] }) { 
  return await api.syncDelta(params) 
}

