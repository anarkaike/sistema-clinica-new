import { servicePackagesKeys } from './keys'
import { listServicePackages, listServicePackagesNoCache, getServicePackageById, createServicePackage, updateServicePackage, removeServicePackage, syncDelta } from './api'
import { useServicePackagesCatalog } from '../catalog/service_packages.store'
import { createEntityQueries } from '@common/queries/entityQueriesFactory'

import { normalizeText } from '@utils/text'
import type { ServicePackage } from '../domain/model'
function normalize(val: any) { return normalizeText(val) }

const q = createEntityQueries<ServicePackage>({
  keys: servicePackagesKeys,
  api: {
    list: async (p: any) => { const { service_packages, meta } = await listServicePackages(p); return { items: service_packages, meta } },
    listNoCache: async (p: any) => { const { service_packages, meta } = await listServicePackagesNoCache(p); return { items: service_packages, meta } },
    getById: getServicePackageById,
    create: createServicePackage,
    update: updateServicePackage,
    remove: removeServicePackage,
    syncDelta
  },
  useCatalog: useServicePackagesCatalog,
  placeholderFilter: (e: any, term: string) => {
    const t = normalize(term)
    const name = normalize(e?.name)
    const desc = normalize(e?.description)
    return name.includes(t) || desc.includes(t)
  }
})

export const useListServicePackages = q.useList
export const useServicePackageById = q.useById
export const useCreateServicePackage = q.useCreate
export const useUpdateServicePackage = q.useUpdate
export const useRemoveServicePackage = q.useRemove
export const useServicePackagesSyncDelta = q.useSyncDelta
export const resyncStaleServicePackages = q.resyncStale
