import { createEntityApi } from '@common/api/entityApiFactory'
import { TransactionSchema, CreateTransactionInput, UpdateTransactionInput } from '../domain/validation'

const api = createEntityApi({
  basePath: '/v1/transactions',
  syncPath: '/v1/transactions/sync',
  normalizeListItem: (e: any, business_id: number) => TransactionSchema.parse({ id: e?.id ?? e?.transaction_id, business_id, ...e }),
  normalizeById: (e: any, business_id: number) => TransactionSchema.parse({ id: e?.id ?? e?.transaction_id, business_id, ...e })
})

export async function listTransactions(params: { business_id: number; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
  const { items, meta } = await api.list(params)
  return { transactions: items, meta }
}

export async function listTransactionsNoCache(params: { business_id: number; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
  const { items, meta } = await api.listNoCache(params)
  return { transactions: items, meta }
}

export async function getTransactionById(business_id: number, id: number) { return await api.getById(business_id, id) }
export async function createTransaction(payload: any) { const parsed = CreateTransactionInput.parse(payload); const data = await api.create(parsed); return TransactionSchema.parse({ business_id: parsed.business_id, ...data }) }
export async function updateTransaction(id: number, payload: any) { const parsed = UpdateTransactionInput.parse(payload); const data = await api.update(id, parsed); return TransactionSchema.parse({ ...data }) }
export async function removeTransaction(id: number) { return await api.remove(id) }
export async function syncDelta(params: { business_id: number; updated_since?: string; exclude_ids?: number[] }) {
  return await api.syncDelta(params)
}

