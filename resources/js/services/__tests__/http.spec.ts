import { describe, it, expect, vi } from 'vitest'
import * as svc from '../http'

vi.mock('idb-keyval', () => {
  const store = new Map<string, string>()
  return {
    createStore: vi.fn(() => ({ name: 'http-etag', store: 'etag' })),
    get: vi.fn(async (key: string) => store.get(key) || null),
    set: vi.fn(async (key: string, value: string) => { store.set(key, value) })
  }
})

vi.mock('../../utils/axiosAuth', () => ({ configureAxiosAuth: vi.fn() }))

describe('services/http', () => {
  it('envia If-None-Match quando ETag está presente', async () => {
    const spy = vi.spyOn(svc.http, 'get').mockResolvedValue({ status: 200, data: { ok: true }, headers: {}, config: { url: '/users', params: { page: 1 } } } as any)
    const { set } = await import('idb-keyval')
    await set('/users?{"page":1}', 'abc')
    await svc.getJSON('/users', { params: { page: 1 } })
    const args = spy.mock.calls[0]
    const cfg = args[1] || {}
    expect(cfg.headers['If-None-Match']).toBe('abc')
  })

  it('retorna null quando status é 304', async () => {
    vi.spyOn(svc.http, 'get').mockResolvedValue({ status: 304, data: {}, headers: {}, config: { url: '/users' } } as any)
    const res = await svc.getJSON('/users')
    expect(res).toBeNull()
  })

  it('post/put/delete retornam data', async () => {
    vi.spyOn(svc.http, 'post').mockResolvedValue({ status: 200, data: { id: 1 } } as any)
    vi.spyOn(svc.http, 'put').mockResolvedValue({ status: 200, data: { id: 1, ok: true } } as any)
    vi.spyOn(svc.http, 'delete').mockResolvedValue({ status: 200, data: { removed: true } } as any)
    expect(await svc.postJSON('/x', { a: 1 })).toEqual({ id: 1 })
    expect(await svc.putJSON('/x/1', { a: 2 })).toEqual({ id: 1, ok: true })
    expect(await svc.deleteJSON('/x/1')).toEqual({ removed: true })
  })
})
