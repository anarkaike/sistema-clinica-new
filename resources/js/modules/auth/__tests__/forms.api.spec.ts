import { describe, it, expect, vi, beforeEach } from 'vitest'
import { login, registerBusiness, requestPasswordReset } from '../data/api'
import { i18n } from '../../../i18n'

vi.mock('@inertiajs/vue3', () => ({
  router: { post: (_url: string, _data: any, opts: any) => { opts?.onSuccess?.() } },
  usePage: () => ({ props: { auth: { token: 't', user: { id: 1 } } } })
}))

describe('auth api forms', () => {
  beforeEach(() => { vi.resetModules() })

  it('login retorna sessão via Inertia', async () => {
    const session = await login({ username: 'a', password: 'b' })
    expect((session as any)?.token).toBe('t')
  })

  it('registerBusiness retorna sessão via Inertia', async () => {
    const session = await registerBusiness({
      business: { name: 'Clinica' },
      unit:     { email: 'u@ex.com' },
      user:     { name: 'A', email: 'a@a.com', password: '12345678', password_confirmation: '12345678' }
    } as any)
    expect((session as any)?.token).toBe('t')
  })

  it('requestPasswordReset resolve boolean conforme resultado', async () => {
    const ok = await requestPasswordReset({ email: 'a@a.com' })
    expect(ok).toBe(true)
  })
})
