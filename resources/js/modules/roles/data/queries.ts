import { rolesKeys } from './keys'
import { listRoles, listRolesNoCache, getRoleById, createRole, updateRole, removeRole, syncDelta } from './api'
import { useRolesCatalog } from '../catalog/roles.store'
import { createEntityQueries } from '@common/queries/entityQueriesFactory'

import type { Role } from '../domain/model'

function normalize(val: any) { return String(val || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '') }

const q = createEntityQueries<Role>({
  keys: rolesKeys,
  api: {
    list: async (p: any) => { const { roles, meta } = await listRoles(p); return { items: roles, meta } },
    listNoCache: async (p: any) => { const { roles, meta } = await listRolesNoCache(p); return { items: roles, meta } },
    getById: getRoleById,
    create: createRole,
    update: updateRole,
    remove: removeRole,
    syncDelta
  },
  useCatalog: useRolesCatalog,
  placeholderFilter: (e: any, term: string) => {
    const t = normalize(term)
    const name = normalize(e?.role_name)
    const slug = normalize(e?.slug)
    const desc = normalize(e?.description)
    return name.includes(t) || slug.includes(t) || desc.includes(t)
  }
})

export const useListRoles = q.useList
export const useRoleById = q.useById
export const useCreateRole = q.useCreate
export const useUpdateRole = q.useUpdate
export const useRemoveRole = q.useRemove
export const useRolesSyncDelta = q.useSyncDelta
export const resyncStaleRoles = q.resyncStale
