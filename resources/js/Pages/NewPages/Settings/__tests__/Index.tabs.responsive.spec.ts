import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import IndexPage from '../SettingsPage.vue'

describe('Settings Index tabs responsive', () => {
  it('exibe seletor apenas no mobile e abas no desktop', async () => {
    const wrapper = mount(IndexPage, {
      global: {
        stubs: {
          AppShell: { template: '<div><slot name="header-actions" /><slot name="body-content" /></div>' },
        }
      }
    })
    const mobileSelector = wrapper.find('.settings-header-select')
    expect(mobileSelector.exists()).toBe(true)
    expect(mobileSelector.classes()).toContain('md:hidden')

    const desktopTabs = wrapper.find('.ant-tabs')
    expect(desktopTabs.exists()).toBe(true)

    const vm: any = wrapper.vm
    expect(vm.tab).toBe('geral')
    vm.tab = 'empresa'
    await wrapper.vm.$nextTick()
    expect(vm.tab).toBe('empresa')
  })
})
