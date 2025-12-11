import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import Component from '../ColorPalettePointsModify.vue'
import { darkenHex, lightenHex, desaturateHex, saturateHex } from '../../../../utils/color'

describe('ColorPalettePointsModify.vue', () => {
  it('renderiza controles e sliders', () => {
    const wrapper = mount(Component, {
      props: { baseColor: '#ff0000', modifySettings: { darken: 0, lighten: 0, saturate: 0, desaturate: 0 }, resultColor: '' },
      global: {
        stubs: {
          'a-popover': { template: '<div><slot /><slot name="content" /></div>' },
          'a-slider': { template: '<input id="stub-slider" />' }
        }
      }
    })
    expect(wrapper.find('#darken').exists()).toBe(true)
    expect(wrapper.find('#lighten').exists()).toBe(true)
    expect(wrapper.find('#saturate').exists()).toBe(true)
    expect(wrapper.find('#desaturate').exists()).toBe(true)
  })

  it('emite resultColor aplicado a partir de modifySettings', async () => {
    const base = '#336699'
    const mods = { darken: 0.2, lighten: 0, desaturate: 0, saturate: 0.1 }
    const wrapper = mount(Component, {
      props: { baseColor: base, modifySettings: mods, resultColor: '' },
      global: {
        stubs: {
          'a-popover': { template: '<div><slot /><slot name="content" /></div>' },
          'a-slider': { template: '<input id="stub-slider" />' }
        }
      }
    })
    let expected = darkenHex(base, mods.darken)
    expected = lightenHex(expected, mods.lighten)
    expected = desaturateHex(expected, mods.desaturate)
    expected = saturateHex(expected, mods.saturate)
    const emitted = wrapper.emitted('update:resultColor') || []
    const last = emitted[emitted.length - 1]
    expect(last && last[0]).toBe(expected)

    const nextMods = { darken: 0, lighten: 0.3, desaturate: 0.2, saturate: 0 }
    await wrapper.setProps({ modifySettings: nextMods })
    let expected2 = darkenHex(base, nextMods.darken)
    expected2 = lightenHex(expected2, nextMods.lighten)
    expected2 = desaturateHex(expected2, nextMods.desaturate)
    expected2 = saturateHex(expected2, nextMods.saturate)
    const emitted2 = wrapper.emitted('update:resultColor') || []
    const last2 = emitted2[emitted2.length - 1]
    expect(last2 && last2[0]).toBe(expected2)
  })
})
