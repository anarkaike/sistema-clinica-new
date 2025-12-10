import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
vi.mock('@inertiajs/vue3', () => ({ router: { visit: vi.fn() } }))
vi.mock('../../modules/patients/data/queries', () => ({ useCreatePatient: () => ({ mutateAsync: vi.fn().mockResolvedValue({}) }) }))
import Create from '../Create.vue'

describe('Patients Create', () => {
  it('renderiza formulário e permite preencher campos', async () => {
    const wrapper = mount(Create, { global: { plugins: [createPinia()], stubs: { AppShell: { template: '<div><slot /></div>' } } } })
    await wrapper.find('input[placeholder="1"]').setValue('1')
    expect(wrapper.find('form').exists()).toBe(true)
  })
})

