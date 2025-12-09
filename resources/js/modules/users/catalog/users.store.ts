import { defineStore } from 'pinia'
import { User } from '../domain/model'
import { keyToString } from '../data/keys'

export const useUsersCatalog = defineStore('catalog.users', {
  state: () => ({
    byId: new Map<number, User>(),
    allIds: [] as number[],
    indexes: new Map<string, { ids: number[]; meta: any; lastSyncAt?: number }>()
  }),
  actions: {
    upsert(user: User) {
      const exists = this.byId.has(user.id)
      this.byId.set(user.id, user)
      if (!exists) this.allIds.push(user.id)
    },
    remove(id: number) {
      if (this.byId.has(id)) {
        this.byId.delete(id)
        this.allIds = this.allIds.filter(x => x !== id)
        for (const [k, v] of this.indexes.entries()) {
          v.ids = v.ids.filter(x => x !== id)
          this.indexes.set(k, v)
        }
      }
    },
    setIndex(key: readonly unknown[], ids: number[], meta: any) {
      const s = keyToString(key)
      this.indexes.set(s, { ids, meta, lastSyncAt: Date.now() })
    },
    getIndex(key: readonly unknown[]) {
      return this.indexes.get(keyToString(key))
    }
  }
})

