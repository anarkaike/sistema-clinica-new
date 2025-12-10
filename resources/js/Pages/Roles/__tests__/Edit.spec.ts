import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
vi.mock('@inertiajs/vue3', () => ({ router: { visit: vi.fn() }, usePage: () => ({ props: { id: 1 } }) }))
import { router } from '@inertiajs/vue3'
vi.mock('../../modules/roles/data/queries', () => ({
  useUpdateRole: () => ({ mutateAsync: vi.fn().mockResolvedValue({}) }),
  useRoleById: () => ({ refetch: vi.fn().mockResolvedValue({ data: { value: { id: 1, role_name: 'Admin', slug: 'admin', description: 'desc' } } }) })
}))
import Edit from '../Edit.vue'

describe('Roles Edit', () => {
  it('carrega dados e salva com navegação', async () => {
    const wrapper = mount(Edit)
    // aguarda carregamento
    await new Promise(r => setTimeout(r, 0))
    expect((wrapper.find('input').element as HTMLInputElement).value).toBe('Admin')
    await wrapper.find('form').trigger('submit.prevent')
    expect(router.visit).toHaveBeenCalledWith('/roles')
  })
})
