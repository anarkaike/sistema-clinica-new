import { getJSON, getJSONNoCache, postJSON, putJSON, deleteJSON } from '../../../services/http'
import { buildListParams } from '../../../common/http/queryParams'

export async function listServices(params: { business_id: number; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
  const { business_id, search, page, per_page, filters } = params
  const flat = buildListParams({ search, page, per_page, filters })
  const data = await getJSON('/services', { params: { ...flat, business_id } })
  const services = (data?.data || []).map((e: any) => ({ id: e?.id ?? e?.service_id, business_id, ...e }))
  return { services, meta: data?.meta || {} }
}

export async function listServicesNoCache(params: { business_id: number; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
  const { business_id, search, page, per_page, filters } = params
  const flat = buildListParams({ search, page, per_page, filters })
  const data = await getJSONNoCache('/services', { params: { ...flat, business_id } })
  const services = (data?.data || []).map((e: any) => ({ id: e?.id ?? e?.service_id, business_id, ...e }))
  return { services, meta: data?.meta || {} }
}

export async function getServiceById(businessId: number, id: number) {
  const data = await getJSON(`/services/${id}`)
  return data ? { business_id: businessId, ...data } : null
}

export async function createService(payload: any) {
  return await postJSON('/services', payload)
}

export async function updateService(id: number, payload: any) {
  return await putJSON(`/services/${id}`, payload)
}

export async function removeService(id: number) {
  return await deleteJSON(`/services/${id}`)
}

export async function syncDelta(params: { business_id: number; updated_since?: string; exclude_ids?: number[] }) {
  const data = await getJSON('/v1/services/sync', { params })
  const changed = (data?.changed || []).map((e: any) => ({ business_id: params.business_id, ...e }))
  const deleted = data?.deleted || []
  return { changed, deleted, serverTime: data?.serverTime }
}
