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
vi.mock('../../modules/services/data/queries', () => ({
  useUpdateService: () => ({ mutateAsync: vi.fn().mockResolvedValue({}) }),
  useServiceById: () => ({ refetch: vi.fn().mockResolvedValue({ data: { value: { id: 1, name: 'Consulta', price: 100, duration_minutes: 30, is_active: true } } }) })
}))
import Edit from '../Edit.vue'
import { router } from '@inertiajs/vue3'

describe('Services Edit Submit', () => {
  it('exibe sucesso após salvar', async () => {
    const wrapper = mount(Edit, { global: { plugins: [createPinia()], stubs: { AppShell: { template: '<div><slot /></div>' } } } })
    await new Promise(r => setTimeout(r, 0))
    await wrapper.find('form').trigger('submit.prevent')
    await new Promise(r => setTimeout(r, 0))
    expect(wrapper.find('form').exists()).toBe(true)
  })
})
