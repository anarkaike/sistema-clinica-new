import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import RegisterForm from '../RegisterForm.vue'
import { i18n } from '../../../../i18n'
import { setActivePinia } from 'pinia'
import { pinia } from '../../../../stores'
import { useAuthStore } from '../../../../stores/auth'

vi.mock('@inertiajs/vue3', () => ({
  router: { post: (_url: string, _data: any, opts: any) => { opts?.onSuccess?.() } },
  usePage: () => ({ props: { auth: { token: 't', user: { id: 1 }, errors: {} } } })
}))

describe('RegisterForm', () => {
  beforeEach(() => {
    setActivePinia(pinia)
    vi.resetModules()
  })

  it('chama setSession ao registrar com sucesso', async () => {
    const wrapper = mount(RegisterForm, { global: { plugins: [i18n] } })
    await wrapper.find('form').trigger('submit.prevent')
    const store = useAuthStore(pinia)
    expect(store.isAuthenticated).toBe(true)
  })
})
