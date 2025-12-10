import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
vi.mock('@inertiajs/vue3', () => ({ router: { visit: vi.fn() } }))
vi.mock('../../modules/patients/data/queries', () => ({ useCreatePatient: () => ({ mutateAsync: vi.fn().mockResolvedValue({}) }) }))
import Create from '../Create.vue'

describe('Patients Create', () => {
  it('renderiza formulário com UserSelect', async () => {
    const wrapper = mount(Create, { global: { plugins: [createPinia()], stubs: { AppShell: { template: '<div><slot /></div>' }, UserSelect: { template: '<select><option value="1">Ana</option></select>' } } } })
    expect(wrapper.find('form').exists()).toBe(true)
  })
})
