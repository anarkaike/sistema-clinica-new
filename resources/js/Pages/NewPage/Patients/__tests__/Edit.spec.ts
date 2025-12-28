import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
vi.mock('@inertiajs/vue3', () => ({ router: { visit: vi.fn() }, usePage: () => ({ props: { id: 1 } }) }))
vi.mock('../../modules/patients/data/queries', () => ({
  useUpdatePatient: () => ({ mutateAsync: vi.fn().mockResolvedValue({}) }),
  usePatientById: () => ({ refetch: vi.fn().mockResolvedValue({ data: { value: { id: 1, emergency_contact_name: 'N', emergency_contact_phone: 'P', origin: 'O' } } }) })
}))
import Edit from '../Edit.vue'

describe('Patients Edit', () => {
  it('carrega dados e exibe formulário', async () => {
    const wrapper = mount(Edit, { global: { plugins: [createPinia()], stubs: { AppShell: { template: '<div><slot /></div>' } } } })
    await new Promise(r => setTimeout(r, 0))
    expect(wrapper.find('form').exists()).toBe(true)
  })
})

