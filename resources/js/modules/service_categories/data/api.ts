import { createEntityApi } from '../../../common/api/entityApiFactory'
import type { ServiceCategory } from '../domain/model'

const api = createEntityApi({
  basePath: '/v1/service-categories',
  syncPath: '/v1/service-categories/sync',
  normalizeListItem: (e: any, business_id: number) => ({
    id: e?.id ?? e?.service_categorie_id,
    business_id,
    business_unit_id: e?.business_unit_id ?? null,
    market_vertical_id: e?.market_vertical_id ?? null,
    name: e?.name ?? '',
    image: e?.image ?? null,
    color: e?.color ?? null,
    icon: e?.icon ?? null,
    description: e?.description ?? null,
    is_active: e?.is_active ?? true,
    created_at: e?.created_at,
    updated_at: e?.updated_at,
    deleted_at: e?.deleted_at ?? null
  } as ServiceCategory),
  normalizeById: (e: any, business_id: number) => ({
    id: e?.id ?? e?.service_categorie_id,
    business_id,
    business_unit_id: e?.business_unit_id ?? null,
    market_vertical_id: e?.market_vertical_id ?? null,
    name: e?.name ?? '',
    image: e?.image ?? null,
    color: e?.color ?? null,
    icon: e?.icon ?? null,
    description: e?.description ?? null,
    is_active: e?.is_active ?? true,
    created_at: e?.created_at,
    updated_at: e?.updated_at,
    deleted_at: e?.deleted_at ?? null
  } as ServiceCategory)
})

export async function listServiceCategories(params: { business_id: number; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
  const { items, meta } = await api.list(params)
  return { serviceCategories: items as ServiceCategory[], meta }
}

export async function listServiceCategoriesNoCache(params: { business_id: number; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
  const { items, meta } = await api.listNoCache(params)
  return { serviceCategories: items as ServiceCategory[], meta }
}

export async function getServiceCategoryById(business_id: number, id: number) {
  const category = await api.getById(business_id, id)
  return category as ServiceCategory
}

export async function createServiceCategory(payload: any) {
  const data = await api.create(payload)
  return data as ServiceCategory
}

export async function updateServiceCategory(id: number, payload: any) {
  const data = await api.update(id, payload)
  return data as ServiceCategory
}

export async function removeServiceCategory(id: number) {
  try {
    const response = await api.remove(id)
    // Orion pode retornar { data: {...} } ou apenas o status
    // Garantimos que sempre retornamos { id } para a mutation
    return { id }
  } catch (error) {
    // Re-throw para que a mutation possa tratar o erro
    throw error
  }
}

export async function syncDelta(params: { business_id: number; updated_since?: string; exclude_ids?: number[] }) {
  const { changed, deleted, serverTime } = await api.syncDelta(params)
  const normalized = (changed || []).map((c: any) => ({
    id: c?.id ?? c?.service_categorie_id,
    business_id: params.business_id,
    business_unit_id: c?.business_unit_id ?? null,
    market_vertical_id: c?.market_vertical_id ?? null,
    name: c?.name ?? '',
    image: c?.image ?? null,
    color: c?.color ?? null,
    icon: c?.icon ?? null,
    description: c?.description ?? null,
    is_active: c?.is_active ?? true,
    created_at: c?.created_at,
    updated_at: c?.updated_at,
    deleted_at: c?.deleted_at ?? null
  })) as ServiceCategory[]
  const tombstones = (deleted || []).map((d: any) => ({ id: Number(d.id), deleted_at: d.deleted_at }))
  return { changed: normalized, deleted: tombstones, serverTime }
}

