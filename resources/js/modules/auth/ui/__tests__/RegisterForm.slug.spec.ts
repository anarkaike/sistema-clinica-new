import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import RegisterForm from '../RegisterForm.vue'
import { i18n } from '../../../../i18n'
import { setActivePinia } from 'pinia'
import { pinia } from '../../../../stores'
import { useAuthStore } from '../../../../stores/auth'
import * as httpMod from '../../../../services/http'

vi.mock('@inertiajs/vue3', () => ({ usePage: () => ({ props: { errors: {} } }) }))

describe('RegisterForm slug', () => {
  beforeEach(() => {
    setActivePinia(pinia)
    vi.resetModules()
  })

  it('envia business.slug gerado pelo nome e popula business/unit na sessão', async () => {
    const postSpy = vi.spyOn(httpMod, 'postJSON').mockResolvedValueOnce({ success: true, data: { token: 't', user: { id: 31, name: 'Alice', email: 'a@a.com', business_id: 3, business_unit_id: 1 }, expiresAt: 123 } } as any)
    const wrapper = mount(RegisterForm, { global: { plugins: [i18n] } })
    await wrapper.find('form').trigger('submit.prevent')
    expect(postSpy).toHaveBeenCalled()
    const args = postSpy.mock.calls[0]
    expect(args[0]).toBe('/v1/auth/register-business')
    const payload = args[1]
    expect(payload?.business?.slug).toBe('clinica')
    const store = useAuthStore(pinia)
    expect(store.business?.business_id).toBe(3)
    expect(store.businessUnit?.business_unit_id).toBe(1)
  })
})
