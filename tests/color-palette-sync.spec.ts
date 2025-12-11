import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ColorPalettePoints from '../resources/js/components/ThemeBuilder/components/ColorPalettePoints.vue'

describe('ColorPalettePoints syncs subconfigs to configs', () => {
  it('writes bg/text/border to configs colorMain subKey', async () => {
    const screenForm = { activeTheme: 'light', activeColor: 'red', activeSubKey: 'default' }
    const configs: any = {}
    const wrapper = mount(ColorPalettePoints, {
      props: {},
      modelValue: undefined,
      slots: {},
      attrs: {},
    })
    await wrapper.setProps({
      screenForm,
      configs,
      subconfigs: { bg: '#123456', text: '#654321', border: '#111111', gradient: [{ color:'#123456', position:0 },{ color:'#ffffff', position:100 }], gradientAngle: 0 }
    })
    const input = wrapper.find('input[type=color]')
    expect(input.exists()).toBe(true)
    const obj = configs
    expect(obj.light.colors.red.colorMain.default.bg).toBe('#123456')
    expect(obj.light.colors.red.colorMain.default.text).toBe('#654321')
    expect(obj.light.colors.red.colorMain.default.border).toBe('#111111')
  })
})

