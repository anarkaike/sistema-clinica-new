import { getJSON, getJSONNoCache, postJSON, putJSON, deleteJSON } from '@services/http'
import { buildListParams } from '@common/http/queryParams'
import { objectToFormData, hasFile } from '@common/utils/formData'

type NormalizeFn<T> = (entity: any, business_id: number) => T

export function createEntityApi<T>(options: {
  basePath: string
  syncPath?: string
  normalizeListItem: NormalizeFn<T>
  normalizeById: NormalizeFn<T>
}) {
  const { basePath, syncPath = `/v1${options.basePath}/sync`, normalizeListItem, normalizeById } = options

  async function list(params: { business_id: number; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
    const { business_id, search, page, per_page, filters } = params
    const flat = buildListParams({ search, page, per_page, filters })
    const data = await getJSON(basePath, { params: { ...flat, business_id } })
    const items = (data?.data || []).map((e: any) => normalizeListItem(e, business_id))
    return { items, meta: data?.meta || {} }
  }

  async function listNoCache(params: { business_id: number; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
    const { business_id, search, page, per_page, filters } = params
    const flat = buildListParams({ search, page, per_page, filters })
    const data = await getJSONNoCache(basePath, { params: { ...flat, business_id } })
    const items = (data?.data || []).map((e: any) => normalizeListItem(e, business_id))
    return { items, meta: data?.meta || {} }
  }

  async function getById(business_id: number, id: number): Promise<T | null> {
    const raw = await getJSON(`${basePath}/${id}`)
    const data = (raw && typeof raw === 'object' && 'data' in raw) ? (raw as any).data : raw
    return data ? normalizeById(data, business_id) : null
  }

  async function create(payload: any): Promise<T> {
    let finalPayload = payload
    if (hasFile(payload)) {
      finalPayload = objectToFormData(payload)
    }
    const raw = await postJSON(basePath, finalPayload)
    const data = (raw && typeof raw === 'object' && 'data' in raw) ? (raw as any).data : raw
    const bid = (payload?.business_id ?? data?.business_id ?? 0) as number
    return normalizeById(data, bid)
  }

  async function update(id: number, payload: any): Promise<T> {
    let finalPayload = payload
    let isMultipart = false

    if (hasFile(payload)) {
      finalPayload = objectToFormData(payload)
      finalPayload.append('_method', 'PUT')
      isMultipart = true
    }

    const raw = isMultipart 
      ? await postJSON(`${basePath}/${id}`, finalPayload)
      : await putJSON(`${basePath}/${id}`, finalPayload)

    const data = (raw && typeof raw === 'object' && 'data' in raw) ? (raw as any).data : raw
    const bid = (payload?.business_id ?? data?.business_id ?? 0) as number
    return normalizeById(data, bid)
  }

  async function remove(id: number) {
    return await deleteJSON(`${basePath}/${id}`)
  }

  async function syncDelta(params: { business_id: number; updated_since?: string; exclude_ids?: number[] }) {
    const data = await getJSON(syncPath, { params })
    const changed = (data?.changed || []).map((e: any) => normalizeById(e, params.business_id))
    const deleted = data?.deleted || []
    return { changed, deleted, serverTime: data?.serverTime }
  }

  return { list, listNoCache, getById, create, update, remove, syncDelta }
}
