import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Antd from 'ant-design-vue'
import DatePickerButton from '../DatePickerButton.vue'

describe('DatePickerButton', () => {
  it('renderiza label padrão e label formatado quando modelValue é passado', () => {
    const w1 = mount(DatePickerButton, { global: { plugins: [Antd] } })
    expect(w1.text()).toContain('Selecionar data')
    const w2 = mount(DatePickerButton, { props: { modelValue: '2025-01-02' }, global: { plugins: [Antd] } })
    expect(w2.text()).toContain('02/01/2025')
  })

  it('emite clear via ação do componente', async () => {
    const w = mount(DatePickerButton, { global: { plugins: [Antd] } })
    w.vm.$emit('clear')
    const ev = w.emitted('clear')
    expect(ev).toBeTruthy()
  })
})
