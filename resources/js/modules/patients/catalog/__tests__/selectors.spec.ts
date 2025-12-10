import { describe, it, expect } from 'vitest'
import { pinia } from '../../../../stores'
import { usePatientsCatalog } from '../patients.store'
import { selectList, selectById } from '../selectors'

describe('patients selectors', () => {
  it('selectList returns items and meta from index', async () => {
    const store = usePatientsCatalog(pinia)
    store.records.set(1, { id: 1, name: 'Ana', email: 'ana@a.com', phone: '123' })
    store.records.set(2, { id: 2, name: 'Bruno', email: 'bruno@b.com', phone: '456' })
    const key = ['business', 1, 'patients', 'list', { page: 1, per_page: 10 }]
    store.setIndex(key, [1, 2], { total: 2, per_page: 10, current_page: 1 })
    const { items, meta } = selectList(1, { page: 1, per_page: 10 })
    expect(items.value.length).toBe(2)
    expect(meta.value.total).toBe(2)
    expect(meta.value.per_page).toBe(10)
    expect(meta.value.current_page).toBe(1)
  })

  it('selectById returns entity or null', () => {
    const store = usePatientsCatalog(pinia)
    store.records.set(5, { id: 5, name: 'Carla', email: 'c@c.com', phone: '789' })
    expect(selectById(5)?.id).toBe(5)
    expect(selectById(99)).toBeNull()
  })
})
