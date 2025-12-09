import { useQuery, useMutation } from '@tanstack/vue-query'
import { usersKeys } from './keys'
import { listUsers, getUserById, createUser, updateUser, removeUser, syncDelta } from './api'
import { useUsersCatalog } from '../catalog/users.store'

export function useListUsers(businessId: number, params: { search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
  const store = useUsersCatalog()
  return useQuery({
    queryKey: usersKeys.list(businessId, params),
    queryFn: async () => {
      const res = await listUsers({ business_id: businessId, ...params })
      if (res) {
        const { users, meta } = res
        users.forEach(u => store.upsert(u))
        const ids = users.map(u => u.id)
        store.setIndex(usersKeys.list(businessId, params), ids, meta)
        return { ids, meta }
      } else {
        const idx = store.getIndex(usersKeys.list(businessId, params))
        const ids = idx?.ids || []
        const meta = idx?.meta || {}
        return { ids, meta }
      }
    },
    keepPreviousData: true
  })
}

export function useUserById(businessId: number, id: number) {
  const store = useUsersCatalog()
  return useQuery({
    queryKey: usersKeys.byId(businessId, id),
    queryFn: async () => {
      const user = await getUserById(businessId, id)
      if (user) store.upsert(user)
      return user || store.byId.get(id) || null
    }
  })
}

export function useCreateUser() {
  const store = useUsersCatalog()
  return useMutation({
    mutationFn: async (payload: any) => await createUser(payload),
    onSuccess(user) {
      store.upsert(user)
    }
  })
}

export function useUpdateUser() {
  const store = useUsersCatalog()
  return useMutation({
    mutationFn: async ({ id, payload }: { id: number; payload: any }) => await updateUser(id, payload),
    onSuccess(user) {
      store.upsert(user)
    }
  })
}

export function useRemoveUser() {
  const store = useUsersCatalog()
  return useMutation({
    mutationFn: async (id: number) => await removeUser(id),
    onSuccess({ id }) {
      store.remove(id)
    }
  })
}

export function useSyncDelta(businessId: number, opts: { updated_since?: string; exclude_ids?: number[]; params?: any }) {
  const store = useUsersCatalog()
  return useQuery({
    queryKey: ['business', businessId, 'users', 'sync', opts],
    queryFn: async () => {
      const { changed, deleted, serverTime } = await syncDelta({ business_id: businessId, updated_since: opts.updated_since, exclude_ids: opts.exclude_ids })
      changed.forEach(u => store.upsert(u))
      deleted.forEach(d => store.remove(d.id))
      const key = usersKeys.list(businessId, opts.params || {})
      const idx = store.getIndex(key)
      if (idx) store.setIndex(key, idx.ids, { ...idx.meta, lastSyncAt: serverTime })
      return { changedIds: changed.map(c => c.id), deletedIds: deleted.map(d => d.id) }
    },
    staleTime: 0
  })
}

export async function resyncStale(businessId: number, params: { search?: string; page?: number; per_page?: number; filters?: Record<string, any> }, maxAgeMs = 60000) {
  const store = useUsersCatalog()
  const key = usersKeys.list(businessId, params)
  const idx = store.getIndex(key)
  const lastSyncAt = idx?.meta?.lastSyncAt
  const since = typeof lastSyncAt === 'string' ? lastSyncAt : undefined
  const ids = idx?.ids || []
  try {
    const { changed, deleted, serverTime } = await syncDelta({ business_id: businessId, updated_since: since, exclude_ids: ids })
    changed.forEach(u => store.upsert(u))
    deleted.forEach(d => store.remove(d.id))
    const current = store.getIndex(key)
    if (current) store.setIndex(key, current.ids, { ...current.meta, lastSyncAt: serverTime })
  } catch {}
}
