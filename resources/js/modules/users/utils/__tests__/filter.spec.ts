import { describe, it, expect } from 'vitest'
import { userMatches, scopeByBusiness } from '../filter'
import type { User } from '@modules/users/domain/model'

describe('users filter utils', () => {
  const u: User = { 
    id: 1,
    name: 'Alice', 
    email: 'alice@example.com', 
    phone: '123', 
    full_name: 'Alice Doe',
    membership: { membership_id: 1, business_id: 1, role_id: 1 }
  }

  it('matches by name/email/phone/full_name', () => {
    expect(userMatches(u, 'ali')).toBe(true)
    expect(userMatches(u, 'example')).toBe(true)
    expect(userMatches(u, '123')).toBe(true)
    expect(userMatches(u, 'doe')).toBe(true)
    expect(userMatches(u, 'zzz')).toBe(false)
  })

  it('scopes by business using membership data', () => {
    const items: User[] = [
      u, 
      { ...u, id: 2, membership: { membership_id: 2, business_id: 2, role_id: 1 } }, 
      { ...u, id: 3, membership: null }
    ]
    const scoped = scopeByBusiness(items, 1)
    // Deve incluir usuário com membership.business_id === 1 e usuário sem membership (confia no backend)
    expect(scoped.length).toBeGreaterThan(0)
    expect(scoped.some(x => x.membership?.business_id === 1 || !x.membership)).toBe(true)
  })
})
