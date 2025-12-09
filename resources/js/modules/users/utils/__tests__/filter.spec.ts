import { describe, it, expect } from 'vitest'
import { userMatches, scopeByBusiness } from '../filter'

describe('users filter utils', () => {
  const u = { name: 'Alice', email: 'alice@example.com', phone: '123', full_name: 'Alice Doe', business_id: 1 }

  it('matches by name/email/phone/full_name', () => {
    expect(userMatches(u, 'ali')).toBe(true)
    expect(userMatches(u, 'example')).toBe(true)
    expect(userMatches(u, '123')).toBe(true)
    expect(userMatches(u, 'doe')).toBe(true)
    expect(userMatches(u, 'zzz')).toBe(false)
  })

  it('scopes by business', () => {
    const items = [u, { ...u, business_id: 2 }, { ...u, business_id: null }]
    const scoped = scopeByBusiness(items, 1)
    expect(scoped.every(x => x.business_id == null || x.business_id === 1)).toBe(true)
  })
})
