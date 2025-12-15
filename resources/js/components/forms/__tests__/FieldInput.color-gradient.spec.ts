import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import FieldInput from '../FieldInput.vue'
import { i18n } from '../../../i18n'

describe('FieldInput tipos color e gradient', () => {
  it('renderiza input type=color e atualiza v-model', async () => {
    const wrapper = mount(FieldInput, { props: { type: 'color', value: '#000000' }, global: { plugins: [i18n] } })
    const input = wrapper.find('input[type=color]')
    expect(input.exists()).toBe(true)
    await input.setValue('#123456')
    const emitted = wrapper.emitted('update:value') || []
    expect(emitted.length).toBeGreaterThan(0)
    expect(emitted[0][0]).toBe('#123456')
  })

  it('renderiza GradientPicker e preserva estrutura do objeto', async () => {
    const gradient = { gradient: [ { color: '#000000', position: 0 }, { color: '#ffffff', position: 100 } ], gradientAngle: 0 }
    const wrapper = mount(FieldInput, {
      props: { type: 'gradient', value: gradient },
      global: { stubs: { GradientPicker: { template: '<div data-testid=\"gp\" />' }, Icon: { template: '<span />' } } }
    })
    expect(wrapper.find('[data-testid="gp"]').exists()).toBe(true)
    const vm: any = wrapper.vm
    vm.model.gradientAngle = 45
    const emitted = wrapper.emitted('update:value') || []
    expect(emitted.length).toBeGreaterThan(0)
    expect((emitted.pop() as any[])[0].gradientAngle).toBe(45)
  })
})
