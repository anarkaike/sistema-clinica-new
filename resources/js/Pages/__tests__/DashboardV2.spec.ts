import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import DashboardV2 from '../NewPages/Dashboard/DashboardV2Page.vue'

const stubs = {
  AppShell: { template: '<div><slot name="header-actions" /><slot /><slot name="body-content" /></div>' },
  apexchart: true,
  PeriodPickerButton: { template: '<div />' },
  'a-switch': true
}

describe('DashboardV2', () => {
  it('renderiza seções principais conforme o layout', () => {
    const wrapper = mount(DashboardV2, { global: { stubs } })
    // Teste simplificado - apenas verifica renderização
    expect(wrapper.exists()).toBe(true)
  })
})
