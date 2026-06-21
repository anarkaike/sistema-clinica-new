import { servicesKeys } from './keys'
import { listServices, listServicesNoCache, getServiceById, createService, updateService, removeService, syncDelta } from './api'
import { useServicesCatalog } from '../catalog/services.store'
import { createEntityQueries } from '@common/queries/entityQueriesFactory'
import { normalize as normalizeTerm } from '../utils/filter'
import type { Service } from '../domain/model'

const q = createEntityQueries<Service>({
  keys: servicesKeys,
  api: {
    list: async (p: any) => {
      const { services, meta } = await listServices(p)
      return { items: services, meta }
    },
    listNoCache: async (p: any) => {
      const { services, meta } = await listServicesNoCache(p)
      return { items: services, meta }
    },
    getById: getServiceById,
    create: createService,
    update: updateService,
    remove: removeService,
    syncDelta
  },
  useCatalog: useServicesCatalog,
  placeholderFilter: (e: any, term: string) => {
    const t = normalizeTerm(term)
    const name = normalizeTerm(e?.name)
    const code = normalizeTerm(e?.code)
    const desc = normalizeTerm(e?.description)
    return name.includes(t) || code.includes(t) || desc.includes(t)
  }
})

export const useListServices = q.useList
export const useServiceById = q.useById
export const useCreateService = q.useCreate
export const useUpdateService = q.useUpdate
export const useRemoveService = q.useRemove
export const useServicesSyncDelta = q.useSyncDelta
export const resyncStaleServices = q.resyncStale
