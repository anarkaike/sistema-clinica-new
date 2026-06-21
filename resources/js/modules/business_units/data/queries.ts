import { businessUnitsKeys } from './keys'
import { listBusinessUnits, listBusinessUnitsNoCache, getBusinessUnitById, createBusinessUnit, updateBusinessUnit, removeBusinessUnit, syncDelta } from './api'
import { useBusinessUnitsCatalog } from '../catalog/business_units.store'
import { createEntityQueries } from '@common/queries/entityQueriesFactory'
import { businessUnitMatches } from '../utils/filter'
import type { BusinessUnit } from '../domain/model'

const q = createEntityQueries<BusinessUnit>({
  keys: businessUnitsKeys,
  api: {
    list: async (p: any) => { const { business_units, meta } = await listBusinessUnits(p); return { items: business_units, meta } },
    listNoCache: async (p: any) => { const { business_units, meta } = await listBusinessUnitsNoCache(p); return { items: business_units, meta } },
    getById: getBusinessUnitById,
    create: createBusinessUnit,
    update: updateBusinessUnit,
    remove: removeBusinessUnit,
    syncDelta
  },
  useCatalog: useBusinessUnitsCatalog,
  placeholderFilter: (e: any, term: string) => businessUnitMatches(e, term)
})

export const useListBusinessUnits = q.useList
export const useBusinessUnitById = q.useById
export const useCreateBusinessUnit = q.useCreate
export const useUpdateBusinessUnit = q.useUpdate
export const useRemoveBusinessUnit = q.useRemove
export const useBusinessUnitsSyncDelta = q.useSyncDelta
export const resyncStaleBusinessUnits = q.resyncStale


