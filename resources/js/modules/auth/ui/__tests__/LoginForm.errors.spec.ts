import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import Antd from 'ant-design-vue'
import { i18n } from '../../../../i18n'

vi.mock('../../data/api', () => ({
  login: vi.fn(async () => null)
}))
vi.mock('@/stores/auth.js', () => ({
  useAuthStore: () => ({ setSession: vi.fn(), clearSession: vi.fn() })
}))

import LoginForm from '../LoginForm.vue'

describe('LoginForm errors', () => {
  it('mostra mensagem de erro quando login falha', async () => {
    const w = mount(LoginForm, { global: { plugins: [Antd, i18n] } })
    await w.find('#username').setValue('a@a.com')
    await w.find('#password').setValue('12345678')
    await (w.vm as any).submit()
    expect(w.text()).toContain(i18n.global.t('auth.loginFailed') as string)
  })
})
