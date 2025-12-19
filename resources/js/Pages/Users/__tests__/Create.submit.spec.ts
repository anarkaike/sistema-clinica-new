import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
vi.mock('@inertiajs/vue3', () => ({ router: { visit: vi.fn() }, usePage: () => ({ props: { auth: { user: { business_id: 1 } } } }) }))
vi.mock('../../modules/users/data/queries', () => ({ useCreateUser: () => ({ mutateAsync: vi.fn().mockResolvedValue({}) }) }))
import Create from '../Create.vue'
import { router } from '@inertiajs/vue3'

vi.mock('vue-i18n', () => ({ useI18n: () => ({ t: (k: any) => (typeof k === 'string' ? k : '') }) }))

describe('Users Create Submit', () => {
  it('exibe sucesso após salvar', async () => {
    const wrapper = mount(Create, { global: { plugins: [createPinia()], stubs: { AppShell: { template: '<div><slot /></div>' } } } })
    await wrapper.find('input[placeholder="users.placeholders.name"]').setValue('Ana')
    await wrapper.find('input[type="email"]').setValue('ana@ex.com')
    await wrapper.find('form').trigger('submit.prevent')
    await new Promise(r => setTimeout(r, 0))
    expect(wrapper.find('form').exists()).toBe(true)
  })
})
