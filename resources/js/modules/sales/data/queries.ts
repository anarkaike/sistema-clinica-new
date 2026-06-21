import { salesKeys } from './keys'
import { listSales, listSalesNoCache, getSaleById, createSale, updateSale, removeSale, syncDelta } from './api'
import { useSalesCatalog } from '../catalog/sales.store'
import { createEntityQueries } from '@common/queries/entityQueriesFactory'
import { saleMatches } from '../utils/filter'
import type { Sale } from '../domain/model'

const q = createEntityQueries<Sale>({
  keys: salesKeys,
  api: {
    list: async (p: any) => { const { sales, meta } = await listSales(p); return { items: sales, meta } },
    listNoCache: async (p: any) => { const { sales, meta } = await listSalesNoCache(p); return { items: sales, meta } },
    getById: getSaleById,
    create: createSale,
    update: updateSale,
    remove: removeSale,
    syncDelta
  },
  useCatalog: useSalesCatalog,
  placeholderFilter: (e: any, term: string) => saleMatches(e, term)
})

export const useListSales = q.useList
export const useSaleById = q.useById
export const useCreateSale = q.useCreate
export const useUpdateSale = q.useUpdate
export const useRemoveSale = q.useRemove
export const useSalesSyncDelta = q.useSyncDelta
export const resyncStaleSales = q.resyncStale

