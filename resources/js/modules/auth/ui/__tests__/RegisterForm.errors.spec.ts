import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import RegisterForm from '../RegisterForm.vue'
import { i18n } from '../../../../i18n'

vi.mock('@inertiajs/vue3', () => ({
  usePage: () => ({ props: { auth: { token: null }, errors: { 'unit.email': 'Email da unidade inválido' } } })
}))

describe('RegisterForm errors', () => {
  beforeEach(() => { vi.resetModules() })

  it('exibe erro de unit.email sob o campo user.email', async () => {
    const wrapper = mount(RegisterForm, { global: { plugins: [i18n] } })
    expect(wrapper.text()).toContain('Email da unidade inválido')
  })
})

