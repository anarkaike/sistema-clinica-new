import { createEntityApi } from '@common/api/entityApiFactory'
import type { ApiKey } from '../domain/model'

const api = createEntityApi<ApiKey>({
  basePath: '/v1/api-keys',
  syncPath: '/v1/api-keys/sync',
  normalizeListItem: (e: any, business_id: number): ApiKey => ({
    id: e?.id ?? e?.api_key_id,
    business_id,
    ...e
  }),
  normalizeById: (e: any, business_id: number): ApiKey => ({
    business_id,
    id: e?.id ?? e?.api_key_id,
    ...e
  })
})

export async function listApiKeys(params: {
  business_id: number
  search?: string
  page?: number
  per_page?: number
  filters?: Record<string, any>
}) {
  const { items, meta } = await api.list(params)
  return { api_keys: items, meta }
}

export async function listApiKeysNoCache(params: {
  business_id: number
  search?: string
  page?: number
  per_page?: number
  filters?: Record<string, any>
}) {
  const { items, meta } = await api.listNoCache(params)
  return { api_keys: items, meta }
}

export async function getApiKeyById(businessId: number, id: number) {
  return await api.getById(businessId, id)
}

export async function createApiKey(payload: any) {
  return await api.create(payload)
}

export async function updateApiKey(id: number, payload: any) {
  return await api.update(id, payload)
}

export async function removeApiKey(id: number) {
  return await api.remove(id)
}

export async function syncDelta(params: {
  business_id: number
  updated_since?: string
  exclude_ids?: number[]
}) {
  return await api.syncDelta(params)
}

