import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
vi.mock('@inertiajs/vue3', () => ({ router: { visit: vi.fn() } }))
vi.mock('../../modules/patients/data/queries', () => ({ useCreatePatient: () => ({ mutateAsync: vi.fn().mockRejectedValue(new Error('fail')) }) }))
vi.mock('../../modules/patients/domain/validation', () => ({ CreatePatientInput: { parse: vi.fn() } }))
import Create from '../Create.vue'
vi.mock('vue-i18n', () => ({ useI18n: () => ({ t: (k: any) => (typeof k === 'string' ? k : '') }) }))

describe('Patients Create Submit Fail', () => {
  it('exibe Alert de erro em falha', async () => {
    const wrapper = mount(Create, { global: { plugins: [createPinia()], stubs: { AppShell: { template: '<div><slot /></div>' }, UserSelect: { template: '<select class="userSel" @change="$emit(\'update:modelValue\', 1)"><option value="1">Ana</option></select>' }, Alert: { template: '<div class="alert"><slot /></div>' } } } })
    await wrapper.find('.userSel').trigger('change')
    await wrapper.find('form').trigger('submit.prevent')
    await new Promise(r => setTimeout(r, 0))
    await new Promise(r => setTimeout(r, 0))
    expect(wrapper.text()).toContain('patients.saveFailed')
  })
})
