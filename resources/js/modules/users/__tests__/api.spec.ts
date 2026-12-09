import { describe, it, expect, vi, afterEach } from 'vitest'
import * as api from '../data/api'
import * as httpMod from '@services/http'

describe('users api', () => {
  afterEach(() => vi.restoreAllMocks())
  it('listUsers achata filters em params e parseia', async () => {
    const getJSON = vi.spyOn(httpMod, 'getJSON').mockResolvedValue({
      data: [
        // ⚠️ NOTA: API retorna membership data, não business_id diretamente
        { id: 1, name: 'A', email: 'a@a.com', membership: { membership_id: 1, business_id: 1, role_id: 1 } },
        { id: 2, name: 'B', email: 'b@b.com', membership: { membership_id: 2, business_id: 1, role_id: 1 } }
      ],
      meta: { total: 2, per_page: 10, current_page: 1 }
    } as any)
    const res = await api.listUsers({ business_id: 1, page: 1, per_page: 10, filters: { role: 'admin' } })
    expect(res.users.map(u => u.name)).toEqual(['A','B'])
    const params = (getJSON.mock.calls[0][1] as any).params
    expect(params).toMatchObject({ business_id: 1, page: 1, limit: 10, role: 'admin' })
  })

  it('listUsersNoCache preserva os itens e metadados', async () => {
    vi.spyOn(httpMod, 'getJSONNoCache').mockResolvedValueOnce({
      data: [{ id: 8, name: 'User', email: 'user@example.com', membership: { membership_id: 8, business_id: 1, role_id: 1 } }],
      meta: { total: 1, per_page: 10, current_page: 1 },
    })
    const result = await api.listUsersNoCache({ business_id: 1 })
    expect(result.items.map(user => user.id)).toEqual([8])
    expect(result.meta.total).toBe(1)
  })

  it('getUserById retorna usuário parseado', async () => {
    // ⚠️ NOTA: API retorna membership data, não business_id diretamente
    const getJSON = vi.spyOn(httpMod, 'getJSON').mockResolvedValueOnce({ 
      id: 1, 
      name: 'A', 
      email: 'a@a.com',
      membership: { membership_id: 1, business_id: 1, role_id: 1 }
    } as any)
    const u = await api.getUserById(1, 1)
    expect(u).toMatchObject({ id: 1, name: 'A' })
  })

  it('create/update/remove delegam para http e validam payload', async () => {
    // ⚠️ NOTA: API retorna membership data, não business_id diretamente
    vi.spyOn(httpMod, 'postJSON').mockResolvedValueOnce({ 
      id: 3, 
      name: 'C', 
      email: 'c@c.com',
      membership: { membership_id: 3, business_id: 1, role_id: 1 }
    } as any)
    vi.spyOn(httpMod, 'putJSON').mockResolvedValueOnce({ 
      id: 1, 
      name: 'A2', 
      email: 'a@a.com',
      membership: { membership_id: 1, business_id: 1, role_id: 1 }
    } as any)
    vi.spyOn(httpMod, 'deleteJSON').mockResolvedValueOnce({ ok: true } as any)
    const created = await api.createUser({ business_id: 1, name: 'C', full_name: 'User C', role_id: 1, email: 'c@c.com', password: 'password123', password_confirmation: 'password123' })
    expect(created).toMatchObject({ id: 3, name: 'C' })
    const updated = await api.updateUser(1, { name: 'A2' })
    expect(updated).toMatchObject({ id: 1, name: 'A2' })
    const removed = await api.removeUser(2)
    expect(removed).toEqual({ id: 2 })
  })

  it('syncDelta mapeia changed/deleted e serverTime', async () => {
    // ⚠️ NOTA: API retorna membership data, não business_id diretamente
    vi.spyOn(httpMod, 'getJSON').mockResolvedValueOnce({
      changed: [ { 
        id: 1, 
        name: 'A', 
        email: 'a@a.com',
        membership: { membership_id: 1, business_id: 1, role_id: 1 }
      } ],
      deleted: [ { id: 2, deleted_at: '2024-01-01T00:00:00Z' } ],
      serverTime: '2025-01-01T00:00:00Z'
    } as any)
    const res = await api.syncDelta({ business_id: 1 })
    expect(res.changed.map(c => c.id)).toEqual([1])
    expect(res.deleted.map(d => d.id)).toEqual([2])
    expect(res.serverTime).toBe('2025-01-01T00:00:00Z')
  })
})
