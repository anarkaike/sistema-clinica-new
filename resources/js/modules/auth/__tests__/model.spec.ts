import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia } from 'pinia'
import { pinia } from '../../../stores'
import { useAuthStore } from '../../../stores/auth'
import { currentUser, currentBusiness, currentBusinessUnit } from '../domain/model'

describe('auth domain model', () => {
  beforeEach(() => setActivePinia(pinia))

  it('maps session user to typed User/Business/BusinessUnit', () => {
    const store = useAuthStore()
    store.setSession({
      token:      't',
      user:       { id: 10, name: 'Alice', email: 'a@a.com', business_id: 1, business_unit_id: 2 },
      expiresAt:  Date.now() + 3600_000
    })
    const u = currentUser()
    expect(u?.id).toBe(10)
    expect(u?.business_id).toBe(1)
    const b = currentBusiness()
    expect(b?.business_id).toBe(1)
    const bu = currentBusinessUnit()
    expect(bu?.business_unit_id).toBe(2)
    expect(bu?.business_id).toBe(1)
  })
})
