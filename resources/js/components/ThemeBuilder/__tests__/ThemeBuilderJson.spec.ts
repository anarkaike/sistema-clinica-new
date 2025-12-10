import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ThemeBuilderJson from '@components/ThemeBuilder/ThemeBuilderJson.vue'

describe('ThemeBuilderJson', () => {
  it('renderiza JSON completo quando activeJson = full', () => {
    const json = {
      light: {
        theme: { name: 'Claro', description: 'Tema claro' },
        colors: { default: { bg: '#f5f5f5', text: '#333333' } }
      }
    }

    const wrapper = mount(ThemeBuilderJson, {
      props: {
        json,
        screenForm: { activeJson: 'full', activeTheme: 'light' }
      },
      global: {
        stubs: {
          'a-tabs': {
            template: '<div><slot></slot></div>'
          },
          'a-tab-pane': {
            template: '<div><slot></slot></div>'
          },
          SessionHeader: {
            template: '<div />'
          }
        }
      }
    })

    const pre = wrapper.find('pre')
    expect(pre.exists()).toBe(true)
    expect(pre.text()).toContain('"light"')
    expect(pre.text()).toContain('"theme"')
  })
})

