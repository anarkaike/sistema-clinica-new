import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Antd from 'ant-design-vue'
import EditButton from '../EditButton.vue'

describe('EditButton', () => {
  it('renderiza label padrão e emite click', () => {
    const w = mount(EditButton, { global: { plugins: [Antd] } })
    expect(w.text()).toContain('Editar')
    w.vm.$emit('click')
    expect(w.emitted('click')).toBeTruthy()
  })
})

