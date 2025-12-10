import { defineStore } from 'pinia'
import { readEntity, writeEntity } from '../storage/catalogPersist'

function cloneJSON(obj: any) { try { return JSON.parse(JSON.stringify(obj)) } catch { return obj } }

export function createCatalogStore<T>(entityKey: string, storeName: string, keyToString: (key: readonly unknown[]) => string, extraGetters?: Record<string, any>) {
  let persistTimer: any = null
  async function readPersist() { return await readEntity(entityKey) }
  async function writePersist(payload: any) { return await writeEntity(entityKey, payload) }

  return defineStore(storeName, {
    state: () => ({
      records: new Map<number, T>(),
      order: [] as number[],
      indexes: {} as Record<string, { ids: number[]; meta: any; lastSyncAt?: number }>,
      summaries: {} as Record<string, { meta: any; lastSyncAt?: number }>,
      hydrated: false,
      hydrating: false
    }),
    getters: {
      byId(state) {
        return state.records
      },
      allIds(state) {
        return state.order
      },
      ...(extraGetters || {})
    },
    actions: {
      async hydrate() {
        if (this.hydrated || this.hydrating) return
        this.hydrating = true
        try {
          const payload: any = await readPersist()
          if (payload) {
            const list: T[] = Array.isArray(payload.records)
              ? payload.records
              : (Array.isArray(payload.byId) ? payload.byId : [])
            const ord: number[] = Array.isArray(payload.order) ? payload.order : []
            if (list.length) {
              this.records = new Map<number, T>()
              ;(list as any[]).forEach((e: any) => { this.records.set(e.id, e as T) })
            }
            if (ord.length) {
              this.order = ord
            } else if (list.length) {
              this.order = (list as any[]).map(e => e.id)
            }
          }
          if (payload && payload.indexes && Array.isArray(payload.indexes)) {
            this.indexes = {}
            payload.indexes.forEach((e: any) => { this.indexes[e.key] = { ids: e.ids, meta: e.meta, lastSyncAt: e.lastSyncAt } })
          }
          if (payload && payload.summaries && Array.isArray(payload.summaries)) {
            this.summaries = {}
            payload.summaries.forEach((e: any) => { this.summaries[e.key] = { meta: e.meta, lastSyncAt: e.lastSyncAt } })
          }
          if (!payload) {
            await writePersist({ records: [], order: [], indexes: [], summaries: [] })
          }
        } catch {}
        this.hydrated = true
        this.hydrating = false
      },
      schedulePersist() {
        if (persistTimer) clearTimeout(persistTimer)
        persistTimer = setTimeout(async () => {
          const recordsArr = Array.from(this.records.values()).map(e => cloneJSON(e))
          const orderArr = this.order.slice()
          const idxEntries = Object.entries(this.indexes as Record<string, { ids: number[]; meta: any; lastSyncAt?: number }>)
          const idxArr = idxEntries.map(([key, v]) => ({ key, ids: cloneJSON(v.ids), meta: cloneJSON(v.meta), lastSyncAt: v.lastSyncAt }))
          const sumEntries = Object.entries(this.summaries as Record<string, { meta: any; lastSyncAt?: number }>)
          const sumArr = sumEntries.map(([key, v]) => ({ key, meta: cloneJSON(v.meta), lastSyncAt: v.lastSyncAt }))
          try { await writePersist({ records: recordsArr, order: orderArr, indexes: idxArr, summaries: sumArr }) } catch {}
        }, 750)
      },
      async persistNow() {
        const recordsArr = Array.from(this.records.values()).map(e => cloneJSON(e))
        const orderArr = this.order.slice()
        const idxEntries = Object.entries(this.indexes as Record<string, { ids: number[]; meta: any; lastSyncAt?: number }>)
        const idxArr = idxEntries.map(([key, v]) => ({ key, ids: cloneJSON(v.ids), meta: cloneJSON(v.meta), lastSyncAt: v.lastSyncAt }))
        const sumEntries = Object.entries(this.summaries as Record<string, { meta: any; lastSyncAt?: number }>)
        const sumArr = sumEntries.map(([key, v]) => ({ key, meta: cloneJSON(v.meta), lastSyncAt: v.lastSyncAt }))
        await writePersist({ records: recordsArr, order: orderArr, indexes: idxArr, summaries: sumArr })
      },
      upsert(entity: T & { id: number }) {
        const exists = this.records.has(entity.id)
        this.records.set(entity.id, entity as T)
        if (!exists) this.order.push(entity.id)
        this.schedulePersist()
      },
      remove(id: number) {
        if (this.records.has(id)) {
          this.records.delete(id)
          this.order = this.order.filter(x => x !== id)
          for (const [k, v] of Object.entries(this.indexes as Record<string, { ids: number[]; meta: any; lastSyncAt?: number }>)) {
            v.ids = v.ids.filter(x => x !== id)
            this.indexes[k] = v
          }
          this.schedulePersist()
        }
      },
      setIndex(key: readonly unknown[], ids: number[], meta: any) {
        const s = keyToString(key)
        this.indexes[s] = { ids, meta, lastSyncAt: Date.now() }
        this.schedulePersist()
      },
      getIndex(key: readonly unknown[]) { return this.indexes[keyToString(key)] },
      setSummary(key: readonly unknown[], meta: any) {
        const s = keyToString(key)
        this.summaries[s] = { meta, lastSyncAt: Date.now() }
        this.schedulePersist()
      },
      getSummary(key: readonly unknown[]) { return this.summaries[keyToString(key)] }
    }
  })
}
