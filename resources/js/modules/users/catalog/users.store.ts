import { defineStore } from 'pinia'
import { User } from '../domain/model'
import { keyToString } from '../data/keys'
import { readEntity, writeEntity } from '../../../common/storage/catalogPersist'
function cloneJSON<T>(obj: T): T { try { return JSON.parse(JSON.stringify(obj)) } catch { return obj } }

async function readPersist() { return await readEntity('users') }
async function writePersist(payload: any) { return await writeEntity('users', payload) }
let persistTimer: any = null

export const useUsersCatalog = defineStore('catalog.users', {
  state: () => ({
    records: new Map<number, User>(),
    order: [] as number[],
    indexes: {} as Record<string, { ids: number[]; meta: any; lastSyncAt?: number }>,
    summaries: {} as Record<string, { meta: any; lastSyncAt?: number }>,
    hydrated: false
  }),
  actions: {
    async hydrate() {
      if (this.hydrated) return
      try {
        const payload: any = await readPersist()
        if (payload) {
          const list: User[] = Array.isArray(payload.records)
            ? payload.records
            : (Array.isArray(payload.byId) ? payload.byId : [])
          const ord: number[] = Array.isArray(payload.order) ? payload.order : []
          if (list.length) {
            this.records = new Map<number, User>()
            list.forEach((u: User) => { this.records.set(u.id, u) })
          }
          if (ord.length) {
            this.order = ord
          } else if (list.length) {
            this.order = list.map(u => u.id)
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
    },
    schedulePersist() {
      if (persistTimer) clearTimeout(persistTimer)
      persistTimer = setTimeout(async () => {
        const recordsArr = Array.from(this.records.values()).map(u => cloneJSON(u))
        const orderArr = this.order.slice()
        const idxArr = Object.entries(this.indexes).map(([key, v]) => ({ key, ids: cloneJSON(v.ids), meta: cloneJSON(v.meta), lastSyncAt: v.lastSyncAt }))
        const sumArr = Object.entries(this.summaries).map(([key, v]) => ({ key, meta: cloneJSON(v.meta), lastSyncAt: v.lastSyncAt }))
        try {
          await writePersist({ records: recordsArr, order: orderArr, indexes: idxArr, summaries: sumArr })
        } catch (e) {
          if (import.meta?.env?.DEV) console.warn('[catalog.users] persist failed', e)
        }
      }, 750)
    },
    async persistNow() {
      const recordsArr = Array.from(this.records.values()).map(u => cloneJSON(u))
      const orderArr = this.order.slice()
      const idxArr = Object.entries(this.indexes).map(([key, v]) => ({ key, ids: cloneJSON(v.ids), meta: cloneJSON(v.meta), lastSyncAt: v.lastSyncAt }))
      const sumArr = Object.entries(this.summaries).map(([key, v]) => ({ key, meta: cloneJSON(v.meta), lastSyncAt: v.lastSyncAt }))
      await writePersist({ records: recordsArr, order: orderArr, indexes: idxArr, summaries: sumArr })
    },
    upsert(user: User) {
      const exists = this.records.has(user.id)
      this.records.set(user.id, user)
      if (!exists) this.order.push(user.id)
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
    getIndex(key: readonly unknown[]) {
      return this.indexes[keyToString(key)]
    },
    setSummary(key: readonly unknown[], meta: any) {
      const s = keyToString(key)
      this.summaries[s] = { meta, lastSyncAt: Date.now() }
      this.schedulePersist()
    },
    getSummary(key: readonly unknown[]) {
      return this.summaries[keyToString(key)]
    }
  }
})
