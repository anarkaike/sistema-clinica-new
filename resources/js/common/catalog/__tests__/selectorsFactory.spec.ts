import { describe, it, expect } from 'vitest'
import { createCatalogStore } from '../catalogFactory'
import { createPinia, setActivePinia } from 'pinia'
import { createEntityKeys, keyToString } from '../../../utils/keys'

function setupStore() {
  setActivePinia(createPinia())
  const useStore = createCatalogStore<any>('test', 'catalog.test', keyToString)
  const store = useStore()
  store.upsert({ id: 1, name: 'A', business_id: 10 })
  store.upsert({ id: 2, name: 'B', business_id: 10 })
  const keys = createEntityKeys('tests')
  const idxKey = keys.indexes(10, { page: 1, per_page: 10 })
  store.setIndex(idxKey, [1, 2], { total: 2, per_page: 10, current_page: 1 })
  return { store, keys }
}

import { createSelectors } from '../selectorsFactory'

describe('selectorsFactory com keys.indexes', () => {
  it('retorna items e meta do índice', () => {
    const { store, keys } = setupStore()
    const sel = createSelectors<any>(() => store, keys, keyToString)
    const { items, meta } = sel.selectList(10, { page: 1, per_page: 10 })
    expect(items.value.length).toBe(2)
    expect(meta.value.total).toBe(2)
  })
})
