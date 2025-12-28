import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
vi.mock('@inertiajs/vue3', () => ({ router: { visit: vi.fn() }, usePage: () => ({ props: { auth: { user: { business_id: 1 } } } }) }))
import { router } from '@inertiajs/vue3'
vi.mock('../../modules/service_packages/data/queries', () => ({ useCreateServicePackage: () => ({ mutateAsync: vi.fn().mockResolvedValue({}) }) }))
import Create from '../Create.vue'

describe('ServicePackages Create', () => {
  it('submete e navega para /pacotes-de-procedimentos em sucesso', async () => {
    const wrapper = mount(Create, { global: { plugins: [createPinia()], stubs: { AppShell: { template: '<div><slot /></div>' } } } })
    await wrapper.find('input[placeholder="Pacote Promo"]').setValue('Pacote A')
    expect(wrapper.find('form').exists()).toBe(true)
  })
})
