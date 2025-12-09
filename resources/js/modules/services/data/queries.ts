import { useQuery, useMutation } from '@tanstack/vue-query'
import { servicesKeys } from './keys'
import { listServices, listServicesNoCache, getServiceById, createService, updateService, removeService, syncDelta } from './api'
import { useServicesCatalog } from '../catalog/services.store'
import { computed, unref } from 'vue'

export function useListServices(businessId: number, params: any) {
  const store = useServicesCatalog()
  return useQuery({
    queryKey: computed(() => servicesKeys.list(businessId, unref(params))),
    queryFn: async () => {
      const p = unref(params)
      const res = await listServices({ business_id: businessId, ...p })
      if (res) {
        const { services, meta } = res
        services.forEach(e => store.upsert(e))
        const ids = services.map(e => e.id)
        store.setIndex(servicesKeys.list(businessId, p), ids, meta)
        store.setSummary(servicesKeys.summary(businessId, p), meta)
        try { await store.persistNow() } catch {}
        return { ids, meta, rows: services }
      } else {
        const idx = store.getIndex(servicesKeys.list(businessId, p))
        const ids = idx?.ids || []
        const meta = idx?.meta || {}
        if (!ids.length) {
          const res2 = await listServicesNoCache({ business_id: businessId, ...p })
          const { services, meta: meta2 } = res2
          services.forEach(e => store.upsert(e))
          const ids2 = services.map(e => e.id)
          store.setIndex(servicesKeys.list(businessId, p), ids2, meta2)
          store.setSummary(servicesKeys.summary(businessId, p), meta2)
          try { await store.persistNow() } catch {}
          return { ids: ids2, meta: meta2, rows: services }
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
      for (const e of store.records.values()) {
        if (!businessId) candidates.push(e)
        else {
          const bid = e?.business_id
          if (bid == null || bid === businessId) candidates.push(e)
        }
      }
      const filtered = term ? candidates.filter(e => {
        const name = (e.name || '').toLowerCase()
        const code = (e.code || '').toLowerCase()
        const desc = (e.description || '').toLowerCase()
        return name.includes(term) || code.includes(term) || desc.includes(term)
      }) : candidates
      const total = filtered.length
      const start = Math.max(0, (pg - 1) * per)
      const end = start + per
      const pageRows = filtered.slice(start, end)
      const ids = pageRows.map(e => e.id)
      return { ids, meta: { total, per_page: per, current_page: pg }, rows: pageRows }
    }
  })
}

export function useServiceById(businessId: number, id: number) {
  const store = useServicesCatalog()
  return useQuery({
    queryKey: servicesKeys.byId(businessId, id),
    queryFn: async () => {
      const entity = await getServiceById(businessId, id)
      if (entity) store.upsert(entity)
      return entity || store.records.get(id) || null
    }
  })
}

export function useCreateService() {
  const store = useServicesCatalog()
  return useMutation({
    mutationFn: async (payload: any) => await createService(payload),
    onSuccess(entity) { store.upsert(entity) }
  })
}

export function useUpdateService() {
  const store = useServicesCatalog()
  return useMutation({
    mutationFn: async ({ id, payload }: { id: number; payload: any }) => await updateService(id, payload),
    onSuccess(entity) { store.upsert(entity) }
  })
}

export function useRemoveService() {
  const store = useServicesCatalog()
  return useMutation({
    mutationFn: async (id: number) => await removeService(id),
    onSuccess({ id }) { store.remove(id) }
  })
}

export function useServicesSyncDelta(businessId: number, opts: { updated_since?: string; exclude_ids?: number[]; params?: any }) {
  const store = useServicesCatalog()
  return useQuery({
    queryKey: ['business', businessId, 'services', 'sync', opts],
    queryFn: async () => {
      const { changed, deleted, serverTime } = await syncDelta({ business_id: businessId, updated_since: opts.updated_since, exclude_ids: opts.exclude_ids })
      changed.forEach(e => store.upsert(e))
      deleted.forEach((d: { id: number }) => store.remove(d.id))
      const key = servicesKeys.list(businessId, opts.params || {})
      const idx = store.getIndex(key)
      if (idx) store.setIndex(key, idx.ids, { ...idx.meta, lastSyncAt: serverTime })
      return { changedIds: changed.map(c => c.id), deletedIds: deleted.map((d: { id: any }) => d.id) }
    },
    staleTime: 0
  })
}

export async function resyncStaleServices(businessId: number, params: { search?: string; page?: number; per_page?: number; filters?: Record<string, any> }, maxAgeMs = 60000) {
  const store = useServicesCatalog()
  const key = servicesKeys.list(businessId, params)
  const idx = store.getIndex(key)
  const lastSyncAt = idx?.meta?.lastSyncAt
  const since = typeof lastSyncAt === 'string' ? lastSyncAt : undefined
  const ids = idx?.ids || []
  try {
    const { changed, deleted, serverTime } = await syncDelta({ business_id: businessId, updated_since: since, exclude_ids: ids })
    changed.forEach(e => store.upsert(e))
    deleted.forEach((d: { id: number }) => store.remove(d.id))
    const current = store.getIndex(key)
    if (current) store.setIndex(key, current.ids, { ...current.meta, lastSyncAt: serverTime })
  } catch {}
}
