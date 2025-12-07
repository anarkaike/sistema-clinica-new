import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import ToggleSwitch from '../ui/ToggleSwitch.vue'

describe('ToggleSwitch', () => {
  it('toggles value', async () => {
    const wrapper = mount(ToggleSwitch, { props: { modelValue: false } })
    await wrapper.trigger('click')
    expect(wrapper.emitted()['update:modelValue'][0]).toEqual([true])
  })
})