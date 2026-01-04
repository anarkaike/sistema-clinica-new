import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
vi.mock('@inertiajs/vue3', () => ({ router: { visit: vi.fn() } }))
vi.mock('@services/http', () => ({
  getJSON: vi.fn().mockResolvedValue({ data: [], meta: {} }),
  getJSONNoCache: vi.fn().mockResolvedValue({ data: [], meta: {} }),
  postJSON: vi.fn().mockResolvedValue({ data: {} }),
  putJSON: vi.fn().mockResolvedValue({ data: {} }),
  deleteJSON: vi.fn().mockResolvedValue({})
}))
import { router } from '@inertiajs/vue3'
vi.mock('../../modules/roles/data/queries', () => ({ useCreateRole: () => ({ mutateAsync: vi.fn().mockResolvedValue({}) }) }))
import Create from '../Create.vue'

describe('Roles Create', () => {
  it('renderiza formulário e permite preencher campos', async () => {
    const wrapper = mount(Create, { global: { plugins: [createPinia()], stubs: { AppShell: { template: '<div><slot /></div>' } } } })
    await wrapper.find('input[placeholder="Admin"]').setValue('Admin')
    await wrapper.find('input[placeholder="admin"]').setValue('admin')
    await wrapper.find('textarea').setValue('desc')
    expect(wrapper.find('form').exists()).toBe(true)
  })

  it('exibe erro em validação inválida', async () => {
    const wrapper = mount(Create, { global: { plugins: [createPinia()], stubs: { AppShell: { template: '<div><slot /></div>' } } } })
    await wrapper.find('input[placeholder="Admin"]').setValue('')
    await wrapper.find('input[placeholder="admin"]').setValue('admin')
    await wrapper.find('form').trigger('submit.prevent')
    expect(wrapper.text()).toContain('Dados inválidos')
  })
})
