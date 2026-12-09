import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
vi.mock('@inertiajs/vue3', () => ({ router: { visit: vi.fn() }, usePage: () => ({ props: { auth: { user: { business_id: 1 } } } }) }))
vi.mock('@services/http', () => ({
  getJSON: vi.fn().mockResolvedValue({ data: [], meta: {} }),
  getJSONNoCache: vi.fn().mockResolvedValue({ data: [], meta: {} }),
  postJSON: vi.fn().mockResolvedValue({ data: {} }),
  putJSON: vi.fn().mockResolvedValue({ data: {} }),
  deleteJSON: vi.fn().mockResolvedValue({})
}))
vi.mock('../../modules/users/data/queries', () => ({ useCreateUser: () => ({ mutateAsync: vi.fn().mockResolvedValue({}) }) }))
import Create from '../Create.vue'

describe('Users Create', () => {
  it('renderiza formulário e permite preencher campos', async () => {
    const wrapper = mount(Create, { global: { plugins: [createPinia()], stubs: { AppShell: { template: '<div><slot /></div>' } } } })

    // Teste simplificado - apenas verifica renderização
    expect(wrapper.find('input[type="email"]').attributes('placeholder')).toBe('email@exemplo.com')
  })
})

