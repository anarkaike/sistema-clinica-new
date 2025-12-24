import { createEntityApi } from '@common/api/entityApiFactory'
import type { Doc } from '../domain/model'

const api = createEntityApi<Doc>({
  basePath: '/v1/docs',
  syncPath: '/v1/docs/sync',
  normalizeListItem: (e: any, business_id: number) => ({
    id: e?.id ?? e?.doc_id,
    doc_id: e?.doc_id ?? e?.id,
    business_id: business_id || e?.business_id,
    business_unit_id: e?.business_unit_id,
    market_vertical_id: e?.market_vertical_id,
    owner_id: e?.owner_id,
    title: e?.title,
    content: e?.content,
    excerpt: e?.excerpt,
    visibility_level: e?.visibility_level || 'private',
    public_token: e?.public_token,
    is_global: e?.is_global || false,
    created_at: e?.created_at,
    updated_at: e?.updated_at,
    deleted_at: e?.deleted_at,
    created_by: e?.created_by,
    updated_by: e?.updated_by,
    deleted_by: e?.deleted_by,
    users: e?.users || [],
    taxonomies: e?.taxonomies || [],
  }),
  normalizeById: (e: any, business_id: number) => ({
    id: e?.id ?? e?.doc_id,
    doc_id: e?.doc_id ?? e?.id,
    business_id: business_id || e?.business_id,
    business_unit_id: e?.business_unit_id,
    market_vertical_id: e?.market_vertical_id,
    owner_id: e?.owner_id,
    title: e?.title,
    content: e?.content,
    excerpt: e?.excerpt,
    visibility_level: e?.visibility_level || 'private',
    public_token: e?.public_token,
    is_global: e?.is_global || false,
    created_at: e?.created_at,
    updated_at: e?.updated_at,
    deleted_at: e?.deleted_at,
    created_by: e?.created_by,
    updated_by: e?.updated_by,
    deleted_by: e?.deleted_by,
    users: e?.users || [],
    taxonomies: e?.taxonomies || [],
    business: e?.business,
    business_unit: e?.business_unit,
    market_vertical: e?.market_vertical,
    owner: e?.owner,
  }),
})

export async function listDocs(params: {
  business_id: number
  search?: string
  page?: number
  per_page?: number
  filters?: Record<string, any>
}) {
  const { items, meta } = await api.list(params)
  return { docs: items, meta }
}

export async function listDocsNoCache(params: {
  business_id: number
  search?: string
  page?: number
  per_page?: number
  filters?: Record<string, any>
}) {
  const { items, meta } = await api.listNoCache(params)
  return { docs: items, meta }
}

export async function getDocById(businessId: number, id: number) {
  return await api.getById(businessId, id)
}

export async function createDoc(payload: any) {
  return await api.create(payload)
}

export async function updateDoc(id: number, payload: any) {
  return await api.update(id, payload)
}

export async function removeDoc(id: number) {
  return await api.remove(id)
}

export async function syncDelta(params: {
  business_id: number
  updated_since?: string
  exclude_ids?: number[]
}) {
  return await api.syncDelta(params)
}

