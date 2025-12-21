import { serviceCategoriesKeys } from './keys'
import { listServiceCategories, listServiceCategoriesNoCache, getServiceCategoryById, createServiceCategory, updateServiceCategory, removeServiceCategory, syncDelta } from './api'
import { useServiceCategoriesCatalog } from '../catalog/service_categories.store'
import type { ServiceCategory } from '../domain/model'
import { createEntityQueries } from '../../../common/queries/entityQueriesFactory'
import { normalizeText } from '../../../utils/text'

const q = createEntityQueries<ServiceCategory>({
  keys: serviceCategoriesKeys,
  api: {
    list: async (p: any) => {
      const { serviceCategories, meta } = await listServiceCategories(p)
      return { items: serviceCategories, meta }
    },
    listNoCache: async (p: any) => {
      const { serviceCategories, meta } = await listServiceCategoriesNoCache(p)
      return { items: serviceCategories, meta }
    },
    getById: getServiceCategoryById,
    create: createServiceCategory,
    update: updateServiceCategory,
    remove: removeServiceCategory,
    syncDelta
  },
  useCatalog: useServiceCategoriesCatalog,
  placeholderFilter: (c: ServiceCategory, term: string) => {
    const t = normalizeText(term)
    const name = normalizeText(c?.name)
    const description = normalizeText(c?.description)
    return name.includes(t) || description.includes(t)
  }
})

export const useListServiceCategories = q.useList
export const useServiceCategoryById = q.useById
export const useCreateServiceCategory = q.useCreate
export const useUpdateServiceCategory = q.useUpdate
export const useRemoveServiceCategory = q.useRemove
export const useServiceCategoriesSyncDelta = q.useSyncDelta
export const resyncStaleServiceCategories = q.resyncStale

