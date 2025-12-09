import { describe, it, expect, vi } from 'vitest'
import * as api from '../data/api'

const getJSON = vi.fn(async () => ({
  data: [
    { id: 1, business_id: 1, name: 'A', email: 'a@a.com' },
    { id: 2, business_id: 1, name: 'B', email: 'b@b.com' }
  ],
  meta: { total: 2, per_page: 10, current_page: 1 }
}))
const postJSON = vi.fn(async () => ({ id: 3, business_id: 1, name: 'C', email: 'c@c.com' }))
const putJSON = vi.fn(async () => ({ id: 1, business_id: 1, name: 'A2', email: 'a@a.com' }))
const deleteJSON = vi.fn(async () => ({ ok: true }))

vi.mock('../../../services/http', () => ({ getJSON, postJSON, putJSON, deleteJSON }))

describe('users api', () => {
  it('listUsers achata filters em params e parseia', async () => {
    const res = await api.listUsers({ business_id: 1, page: 1, per_page: 10, filters: { role: 'admin' } })
    expect(res.users.map(u => u.name)).toEqual(['A','B'])
    const params = getJSON.mock.calls[0][1].params
    expect(params).toMatchObject({ business_id: 1, page: 1, per_page: 10, role: 'admin' })
  })

  it('getUserById retorna usuário parseado', async () => {
    getJSON.mockResolvedValueOnce({ id: 1, business_id: 1, name: 'A', email: 'a@a.com' })
    const u = await api.getUserById(1, 1)
    expect(u).toMatchObject({ id: 1, name: 'A' })
  })

  it('create/update/remove delegam para http e validam payload', async () => {
    const created = await api.createUser({ business_id: 1, name: 'C', email: 'c@c.com' })
    expect(created).toMatchObject({ id: 3, name: 'C' })
    const updated = await api.updateUser(1, { name: 'A2' })
    expect(updated).toMatchObject({ id: 1, name: 'A2' })
    const removed = await api.removeUser(2)
    expect(removed).toEqual({ id: 2 })
  })

  it('syncDelta mapeia changed/deleted e serverTime', async () => {
    getJSON.mockResolvedValueOnce({
      changed: [ { id: 1, business_id: 1, name: 'A', email: 'a@a.com' } ],
      deleted: [ { id: 2, deleted_at: '2024-01-01T00:00:00Z' } ],
      serverTime: '2025-01-01T00:00:00Z'
    })
    const res = await api.syncDelta({ business_id: 1 })
    expect(res.changed.map(c => c.id)).toEqual([1])
    expect(res.deleted.map(d => d.id)).toEqual([2])
    expect(res.serverTime).toBe('2025-01-01T00:00:00Z')
  })
})
