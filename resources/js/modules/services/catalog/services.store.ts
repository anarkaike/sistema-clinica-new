import { defineStore } from 'pinia'
import { keyToString } from '../data/keys'
import { readEntity, writeEntity } from '../../../common/storage/catalogPersist'

function cloneJSON(obj: any) { try { return JSON.parse(JSON.stringify(obj)) } catch { return obj } }

let persistTimer: any = null

export const useServicesCatalog = defineStore('catalog.services', {
  state: () => ({
    records: new Map<number, any>(),
    order: [] as number[],
    indexes: {} as Record<string, { ids: number[]; meta: any; lastSyncAt?: number }>,
    summaries: {} as Record<string, { meta: any; lastSyncAt?: number }>,
    hydrated: false
  }),
  actions: {
    async hydrate() {
      if (this.hydrated) return
      try {
        const payload: any = await readEntity('services')
        if (payload) {
          const list = Array.isArray(payload.records) ? payload.records : (Array.isArray(payload.byId) ? payload.byId : [])
          const ord = Array.isArray(payload.order) ? payload.order : []
          if (list.length) {
            this.records = new Map<number, any>()
            list.forEach((e: any) => { this.records.set(e.id, e) })
          }
          this.order = ord.length ? ord : (list.length ? list.map(e => e.id) : [])
          if (payload.indexes && Array.isArray(payload.indexes)) {
            this.indexes = {}
            payload.indexes.forEach((x: any) => { this.indexes[x.key] = { ids: x.ids, meta: x.meta, lastSyncAt: x.lastSyncAt } })
          }
          if (payload.summaries && Array.isArray(payload.summaries)) {
            this.summaries = {}
            payload.summaries.forEach((x: any) => { this.summaries[x.key] = { meta: x.meta, lastSyncAt: x.lastSyncAt } })
          }
        }
        if (!payload) await writeEntity('services', { records: [], order: [], indexes: [], summaries: [] })
      } catch {}
      this.hydrated = true
    },
    schedulePersist() {
      if (persistTimer) clearTimeout(persistTimer)
      persistTimer = setTimeout(async () => {
        const recordsArr = Array.from(this.records.values()).map(e => cloneJSON(e))
        const orderArr = this.order.slice()
        const idxArr = Object.entries(this.indexes).map(([key, v]) => ({ key, ids: cloneJSON(v.ids), meta: cloneJSON(v.meta), lastSyncAt: v.lastSyncAt }))
        const sumArr = Object.entries(this.summaries).map(([key, v]) => ({ key, meta: cloneJSON(v.meta), lastSyncAt: v.lastSyncAt }))
        try { await writeEntity('services', { records: recordsArr, order: orderArr, indexes: idxArr, summaries: sumArr }) } catch {}
      }, 750)
    },
    async persistNow() {
      const recordsArr = Array.from(this.records.values()).map(e => cloneJSON(e))
      const orderArr = this.order.slice()
      const idxArr = Object.entries(this.indexes).map(([key, v]) => ({ key, ids: cloneJSON(v.ids), meta: cloneJSON(v.meta), lastSyncAt: v.lastSyncAt }))
      const sumArr = Object.entries(this.summaries).map(([key, v]) => ({ key, meta: cloneJSON(v.meta), lastSyncAt: v.lastSyncAt }))
      await writeEntity('services', { records: recordsArr, order: orderArr, indexes: idxArr, summaries: sumArr })
    },
    upsert(entity: any) {
      const exists = this.records.has(entity.id)
      this.records.set(entity.id, entity)
      if (!exists) this.order.push(entity.id)
      this.schedulePersist()
    },
    remove(id: number) {
      if (this.records.has(id)) {
        this.records.delete(id)
        this.order = this.order.filter(x => x !== id)
        for (const [k, v] of Object.entries(this.indexes)) {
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
