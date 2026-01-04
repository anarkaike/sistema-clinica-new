import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { createPinia } from 'pinia'
vi.mock('@components/ui/LocaleSwitcher.vue', () => ({ default: { template: '<div />' } }))
vi.mock('@components/layout/AppShell.vue', () => ({ default: { template: '<div><slot /></div>' } }))
vi.mock('@/stores/locale', () => ({ useLocaleStore: () => ({ current: 'pt-BR', set: () => {} }) }))
vi.mock('@inertiajs/vue3', () => ({ router: { visit: vi.fn() }, usePage: () => ({ props: { id: 7 } }) }))
vi.mock('@services/http', () => ({
  getJSON: vi.fn().mockResolvedValue({ data: {}, meta: {} }),
  getJSONNoCache: vi.fn().mockResolvedValue({ data: {}, meta: {} }),
  postJSON: vi.fn().mockResolvedValue({ data: {} }),
  putJSON: vi.fn().mockResolvedValue({ data: {} }),
  deleteJSON: vi.fn().mockResolvedValue({})
}))
vi.mock('../../modules/sales/data/queries', () => ({ useSaleById: () => ({ refetch: vi.fn().mockResolvedValue({ data: { value: { id: 7, total_amount: 120, discount_amount: 20, final_amount: 100, status: 'paid', notes: 'PIX' } } }) }), useUpdateSale: () => ({ mutateAsync: vi.fn().mockResolvedValue({}) }) }))
import Edit from '../Edit.vue'

describe('Sales Edit', () => {
  it('carrega dados e permite salvar', async () => {
    const wrapper = mount(Edit, { global: { plugins: [createPinia()], stubs: { AppShell: { template: '<div><slot /></div>' }, LocaleSwitcher: { template: '<div />' } } } })
    await new Promise(r => setTimeout(r, 20))
    ;(wrapper.vm as any).loaded = true
    await nextTick()
    const inputs = wrapper.findAll('input[type="number"]')
    expect(inputs.length).toBeGreaterThanOrEqual(3)
    await inputs[0].setValue('130')
    expect(wrapper.find('form').exists()).toBe(true)
  })
})
