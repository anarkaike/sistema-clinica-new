import { servicePackageItemsKeys } from './keys'
import { listServicePackageItems, listServicePackageItemsNoCache, getServicePackageItemById, createServicePackageItem, updateServicePackageItem, removeServicePackageItem, syncDelta } from './api'
import { useServicePackageItemsCatalog } from '../catalog/service_package_items.store'
import { createEntityQueries } from '@common/queries/entityQueriesFactory'
import { normalizeText } from '@utils/text'
import type { ServicePackageItem } from '../domain/model'

function normalize(val: any) {
  return normalizeText(val)
}

const q = createEntityQueries<ServicePackageItem>({
  keys: servicePackageItemsKeys,
  api: {
    list: async (p: any) => {
      const { service_package_items, meta } = await listServicePackageItems(p)
      return { items: service_package_items, meta }
    },
    listNoCache: async (p: any) => {
      const { service_package_items, meta } = await listServicePackageItemsNoCache(p)
      return { items: service_package_items, meta }
    },
    getById: getServicePackageItemById,
    create: createServicePackageItem,
    update: updateServicePackageItem,
    remove: removeServicePackageItem,
    syncDelta
  },
  useCatalog: useServicePackageItemsCatalog,
  placeholderFilter: (e: any, term: string) => {
    const t = normalize(term)
    // Busca por nome do serviço relacionado (se disponível)
    return true // Por enquanto retorna true, pode melhorar depois
  }
})

export const useListServicePackageItems = q.useList
export const useServicePackageItemById = q.useById
export const useCreateServicePackageItem = q.useCreate
export const useUpdateServicePackageItem = q.useUpdate
export const useRemoveServicePackageItem = q.useRemove
export const useServicePackageItemsSyncDelta = q.useSyncDelta
export const resyncStaleServicePackageItems = q.resyncStale

