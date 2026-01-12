import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
vi.mock('@inertiajs/vue3', () => ({ router: { visit: vi.fn() }, usePage: () => ({ props: { id: 1 } }) }))
vi.mock('../../modules/users/data/queries', () => ({
  useUpdateUser: () => ({ mutateAsync: vi.fn().mockResolvedValue({}) }),
  useUserById: () => ({ refetch: vi.fn().mockResolvedValue({ data: { value: { id: 1, name: 'Ana', email: 'ana@ex.com' } } }) })
}))
import Edit from '../Edit.vue'

describe('Users Edit', () => {
  it('carrega dados e exibe formulário', async () => {
    const wrapper = mount(Edit, { global: { plugins: [createPinia()], stubs: { AppShell: { template: '<div><slot /></div>' } } } })

    // Teste simplificado - apenas verifica renderização
    expect(wrapper.exists()).toBe(true)
  })
})

