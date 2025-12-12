import { describe, it, expect, vi, beforeEach } from 'vitest'
import { login, registerBusiness, requestPasswordReset } from '../data/api'
import * as httpMod from '../../../services/http'

describe('auth api forms', () => {
  beforeEach(() => { vi.resetModules(); vi.restoreAllMocks() })

  it('login retorna sessão via API', async () => {
    vi.spyOn(httpMod, 'postJSON').mockResolvedValueOnce({ success: true, data: { token: 't', user: { id: 1 }, expiresAt: 123 } } as any)
    const session = await login({ username: 'a', password: 'b' })
    expect((session as any)?.token).toBe('t')
    expect((session as any)?.user?.id).toBe(1)
  })

  it('registerBusiness retorna sessão via API', async () => {
    vi.spyOn(httpMod, 'postJSON').mockResolvedValueOnce({ success: true, data: { token: 't', user: { id: 1 }, expiresAt: 123 } } as any)
    const session = await registerBusiness({
      business: { name: 'Clinica' },
      unit:     { email: 'u@ex.com' },
      user:     { name: 'A', email: 'a@a.com', password: '12345678', password_confirmation: '12345678' }
    } as any)
    expect((session as any)?.token).toBe('t')
  })

  it('requestPasswordReset resolve boolean conforme resultado', async () => {
    vi.spyOn(httpMod, 'postJSON').mockResolvedValueOnce({ success: true })
    const ok = await requestPasswordReset({ email: 'a@a.com' })
    expect(ok).toBe(true)
  })
})
