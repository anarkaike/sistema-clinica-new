import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
vi.mock('@inertiajs/vue3', () => ({ router: { visit: vi.fn() } }))
import { router } from '@inertiajs/vue3'
vi.mock('../../modules/roles/data/queries', () => ({ useCreateRole: () => ({ mutateAsync: vi.fn().mockResolvedValue({}) }) }))
import Create from '../Create.vue'

describe('Roles Create', () => {
  it('submete e navega para /roles em sucesso', async () => {
    const wrapper = mount(Create)
    await wrapper.find('input[placeholder="Admin"]').setValue('Admin')
    await wrapper.find('input[placeholder="admin"]').setValue('admin')
    await wrapper.find('textarea').setValue('desc')
    await wrapper.find('form').trigger('submit.prevent')
    expect(router.visit).toHaveBeenCalledWith('/roles')
  })

  it('exibe erro em validação inválida', async () => {
    const wrapper = mount(Create)
    await wrapper.find('input[placeholder="Admin"]').setValue('')
    await wrapper.find('input[placeholder="admin"]').setValue('admin')
    await wrapper.find('form').trigger('submit.prevent')
    expect(wrapper.text()).toContain('Dados inválidos')
  })
})
