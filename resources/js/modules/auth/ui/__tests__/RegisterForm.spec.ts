import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import RegisterForm from '../RegisterForm.vue'
import { i18n } from '../../../../i18n'
import { setActivePinia } from 'pinia'
import { pinia } from '../../../../stores'
import { useAuthStore } from '../../../../stores/auth'
import * as httpMod from '../../../../services/http'

vi.mock('@inertiajs/vue3', () => ({ usePage: () => ({ props: { errors: {} } }) }))

describe('RegisterForm', () => {
  beforeEach(() => {
    setActivePinia(pinia)
    vi.resetModules()
  })

  it('chama setSession ao registrar com sucesso', async () => {
    vi.spyOn(httpMod, 'postJSON').mockResolvedValueOnce({ success: true, data: { token: 't', user: { id: 1 }, expiresAt: 123 } } as any)
    const wrapper = mount(RegisterForm, { global: { plugins: [i18n] } })
    await wrapper.find('form').trigger('submit.prevent')
    const store = useAuthStore(pinia)
    expect(store.isAuthenticated).toBe(true)
  })
})
