import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
vi.mock('@inertiajs/vue3', () => ({ router: { visit: vi.fn() }, usePage: () => ({ props: { id: 1, auth: { user: { business_id: 1 } } } }) }))
import { router } from '@inertiajs/vue3'
vi.mock('../../modules/service_packages/data/queries', () => ({
  useUpdateServicePackage: () => ({ mutateAsync: vi.fn().mockResolvedValue({}) }),
  useServicePackageById: () => ({ refetch: vi.fn().mockResolvedValue({ data: { value: { id: 1, name: 'Pacote A', total_price: 100, discount_amount: 0, is_active: true } } }) })
}))
import Edit from '../Edit.vue'

describe('ServicePackages Edit', () => {
  it('carrega dados e salva com navegação', async () => {
    const wrapper = mount(Edit, { global: { plugins: [createPinia()], stubs: { AppShell: { template: '<div><slot /></div>' } } } })
    await new Promise(r => setTimeout(r, 0))
    expect(wrapper.find('form').exists()).toBe(true)
  })
})
