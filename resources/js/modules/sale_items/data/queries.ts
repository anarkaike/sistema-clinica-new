import { saleItemsKeys } from './keys'
import { listSaleItems, listSaleItemsNoCache, getSaleItemById, createSaleItem, updateSaleItem, removeSaleItem, syncDelta } from './api'
import { useSaleItemsCatalog } from '../catalog/sale_items.store'
import { createEntityQueries } from '@common/queries/entityQueriesFactory'
import { saleItemMatches } from '../utils/filter'
import type { SaleItem } from '../domain/model'

const q = createEntityQueries<SaleItem>({
  keys: saleItemsKeys,
  api: {
    list: async (p: any) => { const { sale_items, meta } = await listSaleItems(p); return { items: sale_items, meta } },
    listNoCache: async (p: any) => { const { sale_items, meta } = await listSaleItemsNoCache(p); return { items: sale_items, meta } },
    getById: getSaleItemById,
    create: createSaleItem,
    update: updateSaleItem,
    remove: removeSaleItem,
    syncDelta
  },
  useCatalog: useSaleItemsCatalog,
  placeholderFilter: (e: any, term: string) => saleItemMatches(e, term)
})

export const useListSaleItems = q.useList
export const useSaleItemById = q.useById
export const useCreateSaleItem = q.useCreate
export const useUpdateSaleItem = q.useUpdate
export const useRemoveSaleItem = q.useRemove
export const useSaleItemsSyncDelta = q.useSyncDelta
export const resyncStaleSaleItems = q.resyncStale

