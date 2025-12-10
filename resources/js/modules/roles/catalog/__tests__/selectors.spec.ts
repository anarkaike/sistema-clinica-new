import { describe, it, expect } from 'vitest'
import { pinia } from '../../../../stores'
import { useRolesCatalog } from '../roles.store'
import { selectList, selectById } from '../selectors'

describe('roles selectors', () => {
  it('selectList returns items and meta from index', async () => {
    const store = useRolesCatalog(pinia)
    store.records.set(1, { id: 1, role_name: 'Admin', slug: 'admin' })
    store.records.set(2, { id: 2, role_name: 'User', slug: 'user' })
    const key = ['business', 1, 'roles', 'list', { page: 1, per_page: 10 }]
    store.setIndex(key, [1, 2], { total: 2, per_page: 10, current_page: 1 })
    const { items, meta } = selectList(1, { page: 1, per_page: 10 })
    expect(items.value.length).toBe(2)
    expect(meta.value.total).toBe(2)
    expect(meta.value.per_page).toBe(10)
    expect(meta.value.current_page).toBe(1)
  })

  it('selectById returns entity or null', () => {
    const store = useRolesCatalog(pinia)
    store.records.set(5, { id: 5, role_name: 'Manager', slug: 'manager' })
    expect(selectById(5)?.id).toBe(5)
    expect(selectById(99)).toBeNull()
  })
})
