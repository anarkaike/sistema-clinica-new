import { createEntityApi } from '@common/api/entityApiFactory'
import { SaleSchema, CreateSaleInput, UpdateSaleInput } from '../domain/validation'

const api = createEntityApi({
  basePath: '/v1/sales',
  syncPath: '/v1/sales/sync',
  normalizeListItem: (e: any, business_id: number) => SaleSchema.parse({ id: e?.id ?? e?.sale_id, business_id, ...e }),
  normalizeById: (e: any, business_id: number) => SaleSchema.parse({ id: e?.id ?? e?.sale_id, business_id, ...e })
})

export async function listSales(params: { business_id: number; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
  const { items, meta } = await api.list(params)
  return { sales: items, meta }
}

export async function listSalesNoCache(params: { business_id: number; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
  const { items, meta } = await api.listNoCache(params)
  return { sales: items, meta }
}

export async function getSaleById(business_id: number, id: number) { return await api.getById(business_id, id) }
export async function createSale(payload: any) {
  const parsed = CreateSaleInput.parse(payload)
  const data = await api.create(parsed)
  return SaleSchema.parse({ business_id: parsed.business_id, ...data })
}

export async function updateSale(id: number, payload: any) {
  const parsed = UpdateSaleInput.parse(payload)
  const data = await api.update(id, parsed)
  return SaleSchema.parse({ ...data })
}
export async function removeSale(id: number) { return await api.remove(id) }
export async function syncDelta(params: { business_id: number; updated_since?: string; exclude_ids?: number[] }) {
  return await api.syncDelta(params)
}
