import { salesKeys } from './keys'
import { listSales, listSalesNoCache, getSaleById, createSale, updateSale, removeSale } from './api'
import { useSalesCatalog } from '../catalog/sales.store'
import { createEntityQueries } from '../../../common/queries/entityQueriesFactory'
import { saleMatches } from '../utils/filter'

const q = createEntityQueries<any>({
  keys: salesKeys,
  api: {
    list: async (p: any) => { const { sales, meta } = await listSales(p); return { items: sales, meta } },
    listNoCache: async (p: any) => { const { sales, meta } = await listSalesNoCache(p); return { items: sales, meta } },
    getById: getSaleById,
    create: createSale,
    update: updateSale,
    remove: removeSale,
    syncDelta: async (p: any) => {
      const { sales, meta } = await listSalesNoCache(p)
      const serverTime = (meta?.serverTime as string) || new Date().toISOString()
      return { changed: sales, deleted: [], serverTime }
    }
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

