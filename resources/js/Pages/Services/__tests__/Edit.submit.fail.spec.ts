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
  useUpdateService: () => ({ mutateAsync: vi.fn().mockRejectedValue(new Error('fail')) }),
  useServiceById: () => ({ refetch: vi.fn().mockResolvedValue({ data: { value: { id: 1, name: 'Consulta' } } }) })
}))
vi.mock('../../modules/services/domain/validation', () => ({ UpdateServiceInput: { parse: vi.fn() } }))
import Edit from '../Edit.vue'
vi.mock('vue-i18n', () => ({ useI18n: () => ({ t: (k: any) => (typeof k === 'string' ? k : '') }) }))

describe('Services Edit Submit Fail', () => {
  it('exibe Alert de erro em falha', async () => {
    const wrapper = mount(Edit, { global: { plugins: [createPinia()], stubs: { AppShell: { template: '<div><slot /></div>' }, Alert: { template: '<div class="alert"><slot /></div>' } } } })
    await new Promise(r => setTimeout(r, 0))
    await wrapper.find('form').trigger('submit.prevent')
    await new Promise(r => setTimeout(r, 0))
    await new Promise(r => setTimeout(r, 0))
    expect(wrapper.text()).toContain('Falha ao salvar')
  })
})
