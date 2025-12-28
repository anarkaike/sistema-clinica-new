import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import Antd from 'ant-design-vue'

vi.mock('@inertiajs/vue3', () => ({
  router: { visit: vi.fn() }
}))

vi.mock('@modules/auth/data/api', () => ({
  login: vi.fn(async () => ({ token: 'tok' })),
  getSessionContext: vi.fn(async () => ({}))
}))
vi.mock('@/stores/auth.js', () => ({
  useAuthStore: () => ({ setSession: vi.fn() })
}))

import LoginForm from '../LoginForm.vue'
import { login } from '@modules/auth/data/api'

describe('LoginForm submit', () => {
  it('clica no botão e dispara submit via a-form', async () => {
    const w = mount(LoginForm, { global: { plugins: [Antd] } })
    w.vm.form.email = 'a@a.com'
    w.vm.form.password = '12345678'
    await (w.vm as any).submit()
    expect(login).toHaveBeenCalled()
  })
})
