import { useQuery, useMutation } from '@tanstack/vue-query'
import { usersKeys } from './keys'
import { listUsers, listUsersNoCache, getUserById, createUser, updateUser, removeUser, syncDelta } from './api'
import { useUsersCatalog } from '../catalog/users.store'
import type { User } from '../domain/model'
import { computed, unref } from 'vue'

export function useListUsers(businessId: number, params: { search?: string; page?: number; per_page?: number; filters?: Record<string, any> } | any) {
  const store = useUsersCatalog()
  return useQuery({
    queryKey: computed(() => usersKeys.list(businessId, unref(params))),
    queryFn: async () => {
      const p = unref(params)
      const res = await listUsers({ business_id: businessId, ...p })
      if (res) {
        const { users, meta } = res
        users.forEach(u => store.upsert(u))
        const ids = users.map(u => u.id)
        store.setIndex(usersKeys.list(businessId, p), ids, meta)
        store.setSummary(usersKeys.summary(businessId, p), meta)
        try { await store.persistNow() } catch {}
        return { ids, meta, rows: users }
      } else {
        const idx = store.getIndex(usersKeys.list(businessId, p))
        const ids = idx?.ids || []
        const meta = idx?.meta || {}
        if (!ids.length) {
          const res2 = await listUsersNoCache({ business_id: businessId, ...p })
          const { users, meta: meta2 } = res2
          users.forEach(u => store.upsert(u))
          const ids2 = users.map(u => u.id)
          store.setIndex(usersKeys.list(businessId, p), ids2, meta2)
          store.setSummary(usersKeys.summary(businessId, p), meta2)
          try { await store.persistNow() } catch {}
          return { ids: ids2, meta: meta2, rows: users }
        }
        const rows = ids.map(id => store.records.get(id)).filter(Boolean)
        return { ids, meta, rows }
      }
    },
    placeholderData: () => {
      const p = unref(params) || {}
      const term = String(p.search || '').trim().toLowerCase()
      const per = Number(p.per_page || 10)
      const pg = Number(p.page || 1)
      const candidates: any[] = []
      for (const u of store.records.values()) {
        if (!businessId) {
          candidates.push(u)
        } else {
          const bid = u?.business_id
          if (bid == null || bid === businessId) candidates.push(u)
        }
      }
      const filtered = term
        ? candidates.filter(u => {
            const name = (u.name || '').toLowerCase()
            const email = (u.email || '').toLowerCase()
            const phone = (u.phone || '').toLowerCase()
            const full = ((u?.full_name) || '').toLowerCase()
            return name.includes(term) || email.includes(term) || phone.includes(term) || full.includes(term)
          })
        : candidates
      const total = filtered.length
      const start = Math.max(0, (pg - 1) * per)
      const end = start + per
      const pageRows = filtered.slice(start, end)
      const ids = pageRows.map(u => u.id)
      return { ids, meta: { total, per_page: per, current_page: pg }, rows: pageRows }
    }
  })
}

export function useUserById(businessId: number, id: number) {
  const store = useUsersCatalog()
  return useQuery({
    queryKey: usersKeys.byId(businessId, id),
    queryFn: async () => {
      const user = await getUserById(businessId, id)
      if (user) store.upsert(user)
      return user || store.records.get(id) || null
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
      deleted.forEach((d: { id: number }) => store.remove(d.id))
      const key = usersKeys.list(businessId, opts.params || {})
      const idx = store.getIndex(key)
      if (idx) store.setIndex(key, idx.ids, { ...idx.meta, lastSyncAt: serverTime })
      return { changedIds: changed.map(c => c.id), deletedIds: deleted.map((d: { id: any }) => d.id) }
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
    deleted.forEach((d: { id: number }) => store.remove(d.id))
    const current = store.getIndex(key)
    if (current) store.setIndex(key, current.ids, { ...current.meta, lastSyncAt: serverTime })
  } catch {}
}
