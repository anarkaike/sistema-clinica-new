import { useQuery, useMutation } from '@tanstack/vue-query'
import { successT, errorT, errorRaw } from '@components/ui/notify-i18n'
import { ZodError } from 'zod'
import { translateIssues } from '@common/i18n/zod'
import { computed, unref } from 'vue'

export function createEntityQueries<T>(deps: {
  keys: any
  api: {
    list: (p: any) => Promise<{ items: T[]; meta: any }>
    listNoCache: (p: any) => Promise<{ items: T[]; meta: any }>
    getById: (business_id: number, id: number) => Promise<T | null>
    create: (payload: any) => Promise<T>
    update: (id: number, payload: any) => Promise<T>
    remove: (id: number) => Promise<{ id: number } | any>
    syncDelta: (p: any) => Promise<{ changed: T[]; deleted: { id: number }[]; serverTime: string }>
  }
  useCatalog: () => any
  placeholderFilter: (e: any, term: string) => boolean
}) {
  const { keys, api, useCatalog, placeholderFilter } = deps

  function useList(businessId: number | import('vue').Ref<number | null>, params: any) {
    const store = useCatalog()
    return useQuery({
      queryKey: computed(() => {
        const bid = unref(businessId) || 0
        return keys.indexes ? keys.indexes(bid, unref(params)) : keys.list(bid, unref(params))
      }),
      queryFn: async () => {
        const bid = unref(businessId) || 0
        const p = unref(params)
        const idxKey = (keys.indexes ? keys.indexes(bid, p) : keys.list(bid, p))
        const cachedIndex = store.getIndex(idxKey)
        const maxCacheAge = 5 * 60 * 1000 // 5 minutos

        // Tentar usar dados do catalog primeiro se recentes
        if (cachedIndex?.lastSyncAt) {
          const cacheAge = Date.now() - (typeof cachedIndex.lastSyncAt === 'number' ? cachedIndex.lastSyncAt : new Date(cachedIndex.lastSyncAt).getTime())
          if (cacheAge < maxCacheAge && cachedIndex.ids.length > 0) {
            // Dados do cache são recentes, retornar imediatamente
            const cachedRows = cachedIndex.ids
              .map(id => store.records.get(id))
              .filter(Boolean)

            // Buscar atualizações em background sem bloquear
            api.list({ business_id: bid, ...p }).then(res => {
              if (res) {
                const { items, meta } = res
                items.forEach((e: any) => store.upsert(e))
                const ids = items.map((e: any) => e.id)
                store.setIndex(idxKey, ids, meta)
                store.setSummary(keys.summary(bid, p), meta)
                store.persistNow().catch(() => { })
              }
            }).catch(() => { })

            return {
              ids: cachedIndex.ids,
              meta: cachedIndex.meta,
              rows: cachedRows,
              fromCache: true
            }
          }
        }

        // Buscar dados frescos do servidor
        const res = await api.list({ business_id: bid, ...p })
        if (res) {
          const { items, meta } = res
          items.forEach((e: any) => store.upsert(e))
          const ids = items.map((e: any) => e.id)
          store.setIndex(idxKey, ids, meta)
          store.setSummary(keys.summary(bid, p), meta)
          try { await store.persistNow() } catch { }
          return { ids, meta, rows: items }
        } else {
          const idx = store.getIndex(idxKey)
          const ids = idx?.ids || []
          const meta = idx?.meta || {}
          if (!ids.length) {
            const res2 = await api.listNoCache({ business_id: bid, ...p })
            const { items, meta: meta2 } = res2
            items.forEach((e: any) => store.upsert(e))
            const ids2 = items.map((e: any) => e.id)
            const idxKey2 = (keys.indexes ? keys.indexes(bid, p) : keys.list(bid, p))
            store.setIndex(idxKey2, ids2, meta2)
            store.setSummary(keys.summary(bid, p), meta2)
            try { await store.persistNow() } catch { }
            return { ids: ids2, meta: meta2, rows: items }
          }
          const rows = ids.map((id: number) => store.records.get(id)).filter(Boolean)
          return { ids, meta, rows }
        }
      },
      placeholderData: () => {
        const bid = unref(businessId) || 0
        const p = unref(params) || {}
        const term = String(p.search || '').trim().toLowerCase()
        const per = Number(p.per_page || 10)
        const pg = Number(p.page || 1)
        const idxKey = (keys.indexes ? keys.indexes(bid, p) : keys.list(bid, p))
        const cachedIndex = store.getIndex(idxKey)

        // Usar índice cached se disponível
        if (cachedIndex && cachedIndex.ids.length > 0) {
          const filtered = term
            ? cachedIndex.ids
              .map(id => store.records.get(id))
              .filter(e => e && placeholderFilter(e, term))
            : cachedIndex.ids.map(id => store.records.get(id)).filter(Boolean)

          const total = term ? filtered.length : (cachedIndex.meta?.total || filtered.length)
          const start = Math.max(0, (pg - 1) * per)
          const end = start + per
          const pageRows = filtered.slice(start, end)
          const ids = pageRows.map(e => e.id)

          return {
            ids,
            meta: {
              total,
              per_page: per,
              current_page: pg,
              fromCache: true
            },
            rows: pageRows
          }
        }

        // Fallback para busca em todos os records
        const candidates: any[] = []
        const currentBid = unref(businessId) || 0
        for (const e of store.records.values()) {
          if (!currentBid) candidates.push(e)
          else {
            const rowBid = e?.business_id
            if (rowBid == null || rowBid === currentBid) candidates.push(e)
          }
        }
        const filtered = term ? candidates.filter(e => placeholderFilter(e, term)) : candidates
        const total = filtered.length
        const start = Math.max(0, (pg - 1) * per)
        const end = start + per
        const pageRows = filtered.slice(start, end)
        const ids = pageRows.map(e => e.id)
        return { ids, meta: { total, per_page: per, current_page: pg }, rows: pageRows }
      }
    })
  }

  function useById(businessId: number, id: number) {
    const store = useCatalog()
    return useQuery({
      queryKey: (keys.record ? keys.record(businessId, id) : keys.detail(businessId, id)),
      queryFn: async () => {
        const entity = await api.getById(businessId, id)
        if (entity) store.upsert(entity)
        return entity || store.records.get(id) || null
      }
    })
  }

  function useCreate() {
    const store = useCatalog()
    return useMutation({
      mutationFn: async (payload: any) => await api.create(payload),
      onSuccess(entity) { store.upsert(entity); try { successT('components.notifications.saved', 'components.notifications.savedDesc') } catch { } },
      onError(err) {
        try {
          if (err instanceof ZodError) {
            const msgs = translateIssues(err.issues)
            errorRaw(String(msgs[0] || ''))
            return
          }
        } catch { }
        try { errorT('components.notifications.serverError', 'components.notifications.tryLater') } catch { }
      }
    })
  }

  function useUpdate() {
    const store = useCatalog()
    return useMutation({
      mutationFn: async ({ id, payload }: { id: number; payload: any }) => await api.update(id, payload),
      onSuccess(entity) { store.upsert(entity); try { successT('components.notifications.done', 'components.notifications.updated') } catch { } },
      onError(err) {
        try {
          if (err instanceof ZodError) {
            const msgs = translateIssues(err.issues)
            errorRaw(String(msgs[0] || ''))
            return
          }
        } catch { }
        try { errorT('components.notifications.serverError', 'components.notifications.tryLater') } catch { }
      }
    })
  }

  function useRemove() {
    const store = useCatalog()
    return useMutation({
      mutationFn: async (id: number) => {
        const result = await api.remove(id)
        // Garantir que sempre retornamos { id } mesmo se a API retornar outro formato
        return { id }
      },
      onSuccess(data, id) {
        // Se data não tiver id, usar o id passado como parâmetro
        const finalId = data?.id ?? (typeof id === 'number' ? id : undefined)
        if (finalId) {
          store.remove(finalId)
        }
        try { successT('components.notifications.deleted', 'components.notifications.deletedDesc') } catch { }
      },
      onError(err) {
        try {
          if (err instanceof ZodError) {
            const msgs = translateIssues(err.issues)
            errorRaw(String(msgs[0] || ''))
            return
          }
        } catch { }
        try { errorT('components.notifications.serverError', 'components.notifications.tryLater') } catch { }
      }
    })
  }

  // Debounce para sincronização delta (evita múltiplas chamadas rápidas)
  const syncDeltaDebounceTimers = new Map<string, any>()

  function debounceSyncDelta(key: string, fn: () => Promise<any>, delay = 1000): Promise<any> {
    return new Promise((resolve, reject) => {
      if (syncDeltaDebounceTimers.has(key)) {
        clearTimeout(syncDeltaDebounceTimers.get(key))
      }

      const timer = setTimeout(async () => {
        syncDeltaDebounceTimers.delete(key)
        try {
          const result = await fn()
          resolve(result)
        } catch (error) {
          reject(error)
        }
      }, delay)

      syncDeltaDebounceTimers.set(key, timer)
    })
  }

  function useSyncDelta(businessId: number, opts: { updated_since?: string; exclude_ids?: number[]; params?: any }) {
    const store = useCatalog()
    const syncKey = `sync-${businessId}-${JSON.stringify(opts)}`

    return useQuery({
      queryKey: ['business', businessId, 'sync', opts],
      queryFn: async () => {
        return await debounceSyncDelta(syncKey, async () => {
          const { changed, deleted, serverTime } = await api.syncDelta({ business_id: businessId, updated_since: opts.updated_since, exclude_ids: opts.exclude_ids })

          // Detecção de conflitos: verifica se dados locais foram modificados após última sync
          const conflicts: Array<{ id: number; local: any; server: any }> = []
          const lastSyncAt = opts.updated_since ? new Date(opts.updated_since).getTime() : 0

          changed.forEach((serverEntity: any) => {
            const localEntity = store.records.get(serverEntity.id)

            if (localEntity && localEntity.updated_at && serverEntity.updated_at) {
              const localTime = new Date(localEntity.updated_at).getTime()
              const serverTime = new Date(serverEntity.updated_at).getTime()

              // Se local foi modificado depois da última sync E server também foi modificado
              if (localTime > lastSyncAt && serverTime > lastSyncAt && localTime !== serverTime) {
                conflicts.push({
                  id: serverEntity.id,
                  local: localEntity,
                  server: serverEntity
                })
              }
            }
          })

          // Aplicar mudanças normalmente (server wins por padrão)
          changed.forEach((e: any) => store.upsert(e))
          deleted.forEach((d: { id: number }) => store.remove(d.id))

          // Emitir evento de conflitos para UI resolver se necessário
          if (conflicts.length > 0 && typeof window !== 'undefined') {
            window.dispatchEvent(new CustomEvent('sync:conflicts', {
              detail: { conflicts, businessId }
            }))
          }

          const key = (keys.indexes ? keys.indexes(businessId, opts.params || {}) : keys.list(businessId, opts.params || {}))
          const idx = store.getIndex(key)
          if (idx) store.setIndex(key, idx.ids, { ...idx.meta, lastSyncAt: serverTime })

          return {
            changedIds: changed.map((c: any) => c.id),
            deletedIds: deleted.map((d: { id: any }) => d.id),
            conflicts
          }
        })
      },
      staleTime: 0
    })
  }

  async function resyncStale(businessId: number, params: { search?: string; page?: number; per_page?: number; filters?: Record<string, any> }, maxAgeMs = 60000) {
    const store = useCatalog()
    const key = (keys.indexes ? keys.indexes(businessId, params) : keys.list(businessId, params))
    const idx = store.getIndex(key)
    const lastSyncAt = idx?.meta?.lastSyncAt

    // Verifica se precisa resincronizar baseado no maxAgeMs
    if (lastSyncAt) {
      const lastSyncTime = typeof lastSyncAt === 'string' ? new Date(lastSyncAt).getTime() : lastSyncAt
      const now = Date.now()
      const age = now - lastSyncTime

      if (age < maxAgeMs) {
        // Ainda está dentro do tempo válido, não precisa resincronizar
        return
      }
    }

    const since = typeof lastSyncAt === 'string' ? lastSyncAt : undefined
    const ids = idx?.ids || []
    try {
      const { changed, deleted, serverTime } = await api.syncDelta({ business_id: businessId, updated_since: since, exclude_ids: ids })
      changed.forEach((e: any) => store.upsert(e))
      deleted.forEach((d: { id: number }) => store.remove(d.id))
      const current = store.getIndex(key)
      if (current) store.setIndex(key, current.ids, { ...current.meta, lastSyncAt: serverTime })
    } catch { }
  }

  // useDelete é um alias para useRemove para compatibilidade
  const useDelete = useRemove

  return { useList, useById, useCreate, useUpdate, useRemove, useDelete, useSyncDelta, resyncStale }
}
