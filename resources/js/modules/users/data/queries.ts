import { usersKeys } from './keys'
import { listUsers, listUsersNoCache, getUserById, createUser, updateUser, removeUser, syncDelta } from './api'
import { useUsersCatalog } from '../catalog/users.store'
import type { User } from '../domain/model'
import { createEntityQueries } from '@common/queries/entityQueriesFactory'
import { useMutation } from '@tanstack/vue-query'
import { CreateUserInputFrontend, UpdateUserInputFrontend } from '../domain/validation'
import { ZodError } from 'zod'
import { translateZodError } from '@/common/i18n/zod'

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

// Customizar useCreateUser para validar com Zod antes de enviar
export function useCreateUser() {
  const store = useUsersCatalog()
  return useMutation({
    mutationFn: async (payload: any) => {
      // Validar payload com Zod antes de enviar
      try {
        CreateUserInputFrontend.parse(payload)
      } catch (error) {
        if (error instanceof ZodError) {
          // Lançar erro Zod para ser capturado pelo onError
          throw error
        }
        throw error
      }

      // Se validação passou, criar usuário
      return await createUser(payload)
    },
    onSuccess(entity) {
      store.upsert(entity)
    }
  })
}

// Customizar useUpdateUser para validar com Zod antes de enviar
export function useUpdateUser() {
  const store = useUsersCatalog()
  return useMutation({
    mutationFn: async ({ id, payload }: { id: number; payload: any }) => {
      // Validar payload com Zod antes de enviar
      try {
        UpdateUserInputFrontend.parse(payload)
      } catch (error) {
        if (error instanceof ZodError) {
          // Lançar erro Zod para ser capturado pelo onError
          throw error
        }
        throw error
      }

      // Se validação passou, atualizar usuário
      return await updateUser(id, payload)
    },
    onSuccess(entity) {
      store.upsert(entity)
    }
  })
}

export const useRemoveUser = q.useRemove

export const useSyncDelta = q.useSyncDelta

export const resyncStale = q.resyncStale
