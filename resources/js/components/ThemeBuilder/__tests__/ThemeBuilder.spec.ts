import { mount } from '@vue/test-utils'
import { vi, describe, it, expect } from 'vitest'
import ThemeBuilder from '../ThemeBuilder.vue'

describe('ThemeBuilder', () => {
  it('renderiza sem erro de prop ausente em ThemeBuilderJson', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {})
    const wrapper = mount(ThemeBuilder, {
      global: {
        stubs: {
          'a-form': true,
          'a-tabs': true,
          'a-tab-pane': true,
          Card: true,
          SessionHeader: true,
          ThemeBuilderTests: true,
          ThemeBuilderMainForm: true
        }
      }
    })
    expect(wrapper.exists()).toBe(true)
    const calls = spy.mock.calls.map(args => String(args[0]))
    const hasMissingProp = calls.some(msg => msg.includes('Missing required prop') && msg.includes('screenForm'))
    expect(hasMissingProp).toBe(false)
    spy.mockRestore()
  })
})

