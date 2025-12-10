import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
vi.mock('@inertiajs/vue3', () => ({ router: { visit: vi.fn() }, usePage: () => ({ props: { auth: { user: { business_id: 1 } } } }) }))
vi.mock('../../modules/users/data/queries', () => ({ useCreateUser: () => ({ mutateAsync: vi.fn().mockRejectedValue(new Error('fail')) }) }))
vi.mock('../../modules/users/domain/validation', () => ({ CreateUserInput: { parse: vi.fn() } }))
import { useAuthStore } from '../../../stores/auth'
import Create from '../Create.vue'
vi.mock('vue-i18n', () => ({ useI18n: () => ({ t: (k: any) => (typeof k === 'string' ? k : '') }) }))

describe('Users Create Submit Fail', () => {
  it('exibe Alert de erro em falha', async () => {
    const pinia = createPinia()
    const wrapper = mount(Create, { global: { plugins: [pinia], stubs: { AppShell: { template: '<div><slot /></div>' }, Alert: { template: '<div class="alert"><slot /></div>' } } } })
    const auth = useAuthStore(pinia as any)
    auth.user = { business_id: 1 } as any
    await wrapper.find('form').trigger('submit.prevent')
    await new Promise(r => setTimeout(r, 0))
    await new Promise(r => setTimeout(r, 0))
    expect(wrapper.text()).toContain('Mínimo de 1 caracteres')
  })
})
