import { userProfessionalsKeys } from './keys'
import {
  listUserProfessionals,
  listUserProfessionalsNoCache,
  getUserProfessionalById,
  createUserProfessional,
  updateUserProfessional,
  removeUserProfessional,
  syncDelta
} from './api'
import { useUserProfessionalsCatalog } from '../catalog/user_professionals.store' // Será criado em breve
import type { UserProfessional } from '../domain/model'
import { createEntityQueries } from '../../../common/queries/entityQueriesFactory'

const q = createEntityQueries<UserProfessional>({
  keys: userProfessionalsKeys,
  api: {
    list: async (p: any) => {
      const { userProfessionals, meta } = await listUserProfessionals(p)
      return { items: userProfessionals, meta }
    },
    listNoCache: async (p: any) => {
      const { userProfessionals, meta } = await listUserProfessionalsNoCache(p)
      return { items: userProfessionals, meta }
    },
    getById: getUserProfessionalById,
    create: createUserProfessional,
    update: updateUserProfessional,
    remove: removeUserProfessional,
    syncDelta
  },
  useCatalog: useUserProfessionalsCatalog,
  placeholderFilter: (up: any, term: string) => {
    const t = String(term || '').toLowerCase()
    const name = String(up?.name || '').toLowerCase()
    const email = String(up?.email || '').toLowerCase()
    const bio = String(up?.bio || '').toLowerCase()
    const specialization = String(up?.specialization || '').toLowerCase()
    const license_number = String(up?.license_number || '').toLowerCase()
    return name.includes(t) || email.includes(t) || bio.includes(t) || specialization.includes(t) || license_number.includes(t)
  }
})

export const useListUserProfessionals = q.useList

export const useUserProfessionalById = q.useById

export const useCreateUserProfessional = q.useCreate

export const useUpdateUserProfessional = q.useUpdate

export const useRemoveUserProfessional = q.useRemove

export const useSyncDeltaUserProfessionals = q.useSyncDelta

export const resyncStaleUserProfessionals = q.resyncStale
