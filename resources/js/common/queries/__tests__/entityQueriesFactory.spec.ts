import { describe, it, expect } from 'vitest'
import { createEntityQueries } from '../entityQueriesFactory'
import { createCatalogStore } from '../../catalog/catalogFactory'
import { createEntityKeys, keyToString } from '../../../utils/keys'
import { createPinia, setActivePinia } from 'pinia'

describe('entityQueriesFactory usando keys.indexes', () => {
  it('seta index e summary ao listar', async () => {
    setActivePinia(createPinia())
    const keys = createEntityKeys('tests')
    const useStore = createCatalogStore<any>('tests', 'catalog.tests', keyToString)
    const store = useStore()
    const api = {
      list: async () => ({ items: [{ id: 1, business_id: 10 }], meta: { total: 1 } }),
      listNoCache: async () => ({ items: [], meta: {} }),
      getById: async () => null,
      create: async (p: any) => p,
      update: async (_id: number, p: any) => p,
      remove: async (id: number) => ({ id }),
      syncDelta: async () => ({ changed: [], deleted: [], serverTime: new Date().toISOString() })
    }
    const q = createEntityQueries<any>({ keys, api, useCatalog: () => store, placeholderFilter: () => true })
    const idxKey = keys.indexes(10, { page: 1, per_page: 10 })
    store.setIndex(idxKey, [], { total: 0 })
    await q.resyncStale(10, { page: 1, per_page: 10 })
    const idx = store.getIndex(keys.indexes(10, { page: 1, per_page: 10 }))
    expect(idx?.meta?.lastSyncAt).toBeDefined()
  })
})
