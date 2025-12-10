import { usersKeys } from './keys'
import { listUsers, listUsersNoCache, getUserById, createUser, updateUser, removeUser, syncDelta } from './api'
import { useUsersCatalog } from '../catalog/users.store'
import type { User } from '../domain/model'
import { createEntityQueries } from '../../../common/queries/entityQueriesFactory'

const q = createEntityQueries<User>({
  keys: usersKeys,
  api: {
    list: async (p: any) => {
      const { users, meta } = await listUsers(p)
      return { items: users, meta }
    },
    listNoCache: async (p: any) => {
      const { users, meta } = await listUsersNoCache(p)
      return { items: users, meta }
    },
    getById: getUserById,
    create: createUser,
    update: updateUser,
    remove: removeUser,
    syncDelta
  },
  useCatalog: useUsersCatalog,
  placeholderFilter: (u: any, term: string) => {
    const t = String(term || '').toLowerCase()
    const name = String(u?.name || '').toLowerCase()
    const email = String(u?.email || '').toLowerCase()
    const phone = String(u?.phone || '').toLowerCase()
    const full = String(u?.full_name || '').toLowerCase()
    return name.includes(t) || email.includes(t) || phone.includes(t) || full.includes(t)
  }
})

export const useListUsers = q.useList

export const useUserById = q.useById

export const useCreateUser = q.useCreate

export const useUpdateUser = q.useUpdate

export const useRemoveUser = q.useRemove

export const useSyncDelta = q.useSyncDelta

export const resyncStale = q.resyncStale
