import { transactionsKeys } from './keys'
import { listTransactions, listTransactionsNoCache, getTransactionById, createTransaction, updateTransaction, removeTransaction, syncDelta } from './api'
import { useTransactionsCatalog } from '../catalog/transactions.store'
import { createEntityQueries } from '@common/queries/entityQueriesFactory'
import { transactionMatches } from '../utils/filter'
import type { Transaction } from '../domain/model'

const q = createEntityQueries<Transaction>({
  keys: transactionsKeys,
  api: {
    list: async (p: any) => { const { transactions, meta } = await listTransactions(p); return { items: transactions, meta } },
    listNoCache: async (p: any) => { const { transactions, meta } = await listTransactionsNoCache(p); return { items: transactions, meta } },
    getById: getTransactionById,
    create: createTransaction,
    update: updateTransaction,
    remove: removeTransaction,
    syncDelta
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

