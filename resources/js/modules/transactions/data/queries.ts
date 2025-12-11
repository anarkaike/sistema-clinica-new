import { transactionsKeys } from './keys'
import { listTransactions, listTransactionsNoCache, getTransactionById, createTransaction, updateTransaction, removeTransaction } from './api'
import { useTransactionsCatalog } from '../catalog/transactions.store'
import { createEntityQueries } from '../../../common/queries/entityQueriesFactory'
import { transactionMatches } from '../utils/filter'

const q = createEntityQueries<any>({
  keys: transactionsKeys,
  api: {
    list: async (p: any) => { const { transactions, meta } = await listTransactions(p); return { items: transactions, meta } },
    listNoCache: async (p: any) => { const { transactions, meta } = await listTransactionsNoCache(p); return { items: transactions, meta } },
    getById: getTransactionById,
    create: createTransaction,
    update: updateTransaction,
    remove: removeTransaction,
    syncDelta: async (p: any) => {
      const { transactions, meta } = await listTransactionsNoCache(p)
      const serverTime = (meta?.serverTime as string) || new Date().toISOString()
      return { changed: transactions, deleted: [], serverTime }
    }
  },
  useCatalog: useTransactionsCatalog,
  placeholderFilter: (e: any, term: string) => transactionMatches(e, term)
})

export const useListTransactions = q.useList
export const useTransactionById = q.useById
export const useCreateTransaction = q.useCreate
export const useUpdateTransaction = q.useUpdate
export const useRemoveTransaction = q.useRemove
export const useTransactionsSyncDelta = q.useSyncDelta
export const resyncStaleTransactions = q.resyncStale

