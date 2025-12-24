import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useUsersCatalog } from '../catalog/users.store'

describe('users catalog store', () => {
  beforeEach(() => setActivePinia(createPinia()))

  it('upsert and index maintenance', () => {
    const store = useUsersCatalog()
    // ⚠️ NOTA: users NÃO têm business_id diretamente - use membership
    store.upsert({ id: 1, name: 'A', email: 'a@a.com', membership: { membership_id: 1, business_id: 1, role_id: 1 } })
    store.upsert({ id: 2, name: 'B', email: 'b@b.com', membership: { membership_id: 2, business_id: 1, role_id: 1 } })
    expect(store.byId.get(1)?.name).toBe('A')
    expect(store.allIds).toContain(2)

    store.setIndex(['business', 1, 'users', 'list', {}], [1,2], { total: 2, per_page: 10 })
    const idx = store.getIndex(['business', 1, 'users', 'list', {}])
    expect(idx?.ids).toEqual([1,2])

    store.remove(1)
    expect(store.byId.has(1)).toBe(false)
    const idx2 = store.getIndex(['business', 1, 'users', 'list', {}])
    expect(idx2?.ids).toEqual([2])
  })
})

