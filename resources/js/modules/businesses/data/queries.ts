import { businessesKeys } from './keys'
import { getBusinessById, listBusinesses, createBusiness, updateBusiness, removeBusiness, syncDelta } from './api'
import { useBusinessesCatalog } from '../catalog/businesses.store'
import { createEntityQueries } from '@common/queries/entityQueriesFactory'
import { normalizeText } from '@utils/text'
import type { Business } from '../domain/model'

const q = createEntityQueries<Business>({
  keys: businessesKeys,
  api: {
    list: async (p: any) => {
      const { businesses, meta } = await listBusinesses(p)
      return { items: businesses, meta }
    },
    listNoCache: async (p: any) => {
      // listNoCache implementation
      const { businesses, meta } = await listBusinesses(p)
      return { items: businesses, meta }
    },
    getById: getBusinessById,
    create: createBusiness,
    update: updateBusiness,
    remove: removeBusiness,
    syncDelta
  },
  useCatalog: useBusinessesCatalog,
  placeholderFilter: (e: any, term: string): boolean => {
    const t = normalizeText(term)
    return normalizeText(e?.name).includes(t)
  }
})

export const useListBusinesses = q.useList
export const useBusinessById = q.useById
export const useCreateBusiness = q.useCreate
export const useUpdateBusiness = q.useUpdate
export const useRemoveBusiness = q.useRemove
export const useBusinessesSyncDelta = q.useSyncDelta
export const resyncStaleBusinesses = q.resyncStale
