import { describe, it, expect, beforeEach, vi } from 'vitest'
globalThis.window = {}
import { setActivePinia } from 'pinia'
import { pinia } from '../../stores'
import { useAuthStore } from '../auth'

function createMockAxios() {
  const reqHandlers = []
  const resHandlers = []
  const client = {
    interceptors: {
      request: { use: (fn) => reqHandlers.push(fn) },
      response: { use: (ok, err) => resHandlers.push({ ok, err }) }
    },
    _reqHandlers: reqHandlers,
    _resHandlers: resHandlers
  }
  return client
}

describe('axios auth interceptor', () => {
  beforeEach(() => {
    setActivePinia(pinia)
    globalThis.window = {}
    vi.stubGlobal('localStorage', {
      _data: {},
      getItem(k) { return this._data[k] || null },
      setItem(k, v) { this._data[k] = String(v) },
      removeItem(k) { delete this._data[k] }
    })
  })

  it('adds Authorization header when token exists', async () => {
    const client = createMockAxios()
    const mod = await import('../../utils/axiosAuth')
    mod.configureAxiosAuth(client)
    const auth = useAuthStore(pinia)
    auth.setSession({ token: 'abc', user: { id: 1 } })
    const cfg = await client._reqHandlers[0]({ headers: {} })
    expect(cfg.headers.Authorization).toBe('Bearer abc')
  })

  it('clears session and redirects on 401', async () => {
    const client = createMockAxios()
    const mod = await import('../../utils/axiosAuth')
    const navigate = vi.fn()
    mod.configureAxiosAuth(client, navigate)
    const auth = useAuthStore(pinia)
    auth.setSession({ token: 'abc', user: { id: 1 } })
    const err = { response: { status: 401 } }
    try { await client._resHandlers[0].err(err) } catch {}
    expect(auth.isAuthenticated).toBe(false)
    expect(navigate).toHaveBeenCalledWith('/login')
  })
})