import { describe, it, expect } from 'vitest'
import { pinia } from '../../../../stores'
import { useServicePackagesCatalog } from '../service_packages.store'
import { selectList, selectById } from '../selectors'

describe('service_packages selectors', () => {
  it('selectList returns items and meta from index', async () => {
    const store = useServicePackagesCatalog(pinia)
    store.records.set(1, { id: 1, name: 'Pacote A', total_price: 100, discount_amount: 0, business_id: 1, is_active: true })
    store.records.set(2, { id: 2, name: 'Pacote B', total_price: 200, discount_amount: 10, business_id: 1, is_active: true })
    const key = ['business', 1, 'service_packages', 'list', { page: 1, per_page: 10 }]
    store.setIndex(key, [1, 2], { total: 2, per_page: 10, current_page: 1 })
    const { items, meta } = selectList(1, { page: 1, per_page: 10 })
    expect(items.value.length).toBe(2)
    expect(meta.value.total).toBe(2)
    expect(meta.value.per_page).toBe(10)
    expect(meta.value.current_page).toBe(1)
  })

  it('selectById returns entity or null', () => {
    const store = useServicePackagesCatalog(pinia)
    store.records.set(5, { id: 5, name: 'Pacote C', total_price: 150, discount_amount: 5, business_id: 1, is_active: true })
    expect(selectById(5)?.id).toBe(5)
    expect(selectById(99)).toBeNull()
  })
})
