import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
vi.mock('@inertiajs/vue3', () => ({ router: { visit: vi.fn() }, usePage: () => ({ props: { id: 1 } }) }))
vi.mock('@services/http', () => ({
  getJSON: vi.fn().mockResolvedValue({ data: {}, meta: {} }),
  getJSONNoCache: vi.fn().mockResolvedValue({ data: {}, meta: {} }),
  postJSON: vi.fn().mockResolvedValue({ data: {} }),
  putJSON: vi.fn().mockResolvedValue({ data: {} }),
  deleteJSON: vi.fn().mockResolvedValue({})
}))
import { router } from '@inertiajs/vue3'
vi.mock('../../modules/roles/data/queries', () => ({
  useUpdateRole: () => ({ mutateAsync: vi.fn().mockResolvedValue({}) }),
  useRoleById: () => ({ refetch: vi.fn().mockResolvedValue({ data: { value: { id: 1, role_name: 'Admin', slug: 'admin', description: 'desc' } } }) })
}))
import Edit from '../Edit.vue'

describe('Roles Edit', () => {
  it('carrega dados e exibe formulário', async () => {
    const wrapper = mount(Edit, { global: { plugins: [createPinia()], stubs: { AppShell: { template: '<div><slot /></div>' } } } })
    // aguarda carregamento
    await new Promise(r => setTimeout(r, 0))
    await new Promise(r => setTimeout(r, 0))
    expect(wrapper.find('form').exists()).toBe(true)
  })
})
