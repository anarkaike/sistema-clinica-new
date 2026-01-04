import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
vi.mock('@components/ui/LocaleSwitcher.vue', () => ({ default: { template: '<div />' } }))
vi.mock('@components/layout/AppShell.vue', () => ({ default: { template: '<div><slot /></div>' } }))
vi.mock('@/stores/locale', () => ({ useLocaleStore: () => ({ current: 'pt-BR', set: () => {} }) }))
vi.mock('@inertiajs/vue3', () => ({ router: { visit: vi.fn() }, usePage: () => ({ props: { auth: { user: { business_id: 1 } } } }) }))
vi.mock('@services/http', () => ({
  getJSON: vi.fn().mockResolvedValue({ data: [], meta: {} }),
  getJSONNoCache: vi.fn().mockResolvedValue({ data: [], meta: {} }),
  postJSON: vi.fn().mockResolvedValue({ data: {} }),
  putJSON: vi.fn().mockResolvedValue({ data: {} }),
  deleteJSON: vi.fn().mockResolvedValue({})
}))
vi.mock('../../modules/sales/data/queries', () => ({ useCreateSale: () => ({ mutateAsync: vi.fn().mockResolvedValue({}) }) }))
import Create from '../Create.vue'

describe('Sales Create', () => {
  it('renderiza formulário e permite preencher campos de valores', async () => {
    const wrapper = mount(Create, { global: { plugins: [createPinia()], stubs: { AppShell: { template: '<div><slot /></div>' }, LocaleSwitcher: { template: '<div />' } } } })
    const inputs = wrapper.findAll('input[type="number"]')
    expect(inputs.length).toBeGreaterThanOrEqual(3)
    await inputs[0].setValue('100')
    await inputs[1].setValue('10')
    await inputs[2].setValue('90')
    expect(wrapper.find('form').exists()).toBe(true)
  })
})
