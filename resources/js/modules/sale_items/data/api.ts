import { createEntityApi } from '@common/api/entityApiFactory'
import { SaleItemSchema, CreateSaleItemInput, UpdateSaleItemInput } from '../domain/validation'

const api = createEntityApi({
  basePath: '/sale_items',
  syncPath: '/v1/sale-items/sync',
  normalizeListItem: (e: any, business_id: number) => SaleItemSchema.parse({ id: e?.id ?? e?.sale_item_id, business_id, ...e }),
  normalizeById: (e: any, business_id: number) => SaleItemSchema.parse({ id: e?.id ?? e?.sale_item_id, business_id, ...e })
})

export async function listSaleItems(params: { business_id: number; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
  const { items, meta } = await api.list(params)
  return { sale_items: items, meta }
}

export async function listSaleItemsNoCache(params: { business_id: number; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
  const { items, meta } = await api.listNoCache(params)
  return { sale_items: items, meta }
}

export async function getSaleItemById(business_id: number, id: number) { return await api.getById(business_id, id) }
export async function createSaleItem(payload: any) { const parsed = CreateSaleItemInput.parse(payload); const data = await api.create(parsed); return SaleItemSchema.parse({ business_id: parsed.business_id, ...data }) }
export async function updateSaleItem(id: number, payload: any) { const parsed = UpdateSaleItemInput.parse(payload); const data = await api.update(id, parsed); return SaleItemSchema.parse({ ...data }) }
export async function removeSaleItem(id: number) { return await api.remove(id) }
export async function syncDelta(params: { business_id: number; updated_since?: string; exclude_ids?: number[] }) {
  return await api.syncDelta(params)
}

