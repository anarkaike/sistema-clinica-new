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
vi.mock('../../modules/services/data/queries', () => ({ useCreateService: () => ({ mutateAsync: vi.fn().mockResolvedValue({}) }) }))
import Create from '../Create.vue'

vi.mock('vue-i18n', () => ({ useI18n: () => ({ t: (k: any) => (typeof k === 'string' ? k : '') }) }))

describe('Services Create', () => {
  it('renderiza formulário e permite preencher campos', async () => {
    const wrapper = mount(Create, { global: { plugins: [createPinia()], stubs: { AppShell: { template: '<div><slot /></div>' } } } })
    await wrapper.find('input[placeholder="services.placeholders.name"]').setValue('Consulta')
    expect(wrapper.find('form').exists()).toBe(true)
  })
})

