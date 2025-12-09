import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Antd from 'ant-design-vue'
import TimePickerButton from '../TimePickerButton.vue'

describe('TimePickerButton', () => {
  it('renderiza label padrão e label formatado quando value é passado', () => {
    const w1 = mount(TimePickerButton, { global: { plugins: [Antd] } })
    expect(w1.text()).toContain('Selecionar horário')
    const w2 = mount(TimePickerButton, { props: { value: '13:45' }, global: { plugins: [Antd] } })
    expect(w2.text()).toContain('13:45')
  })

  it('limpa valor e emite clear via ação do componente', async () => {
    const w = mount(TimePickerButton, { global: { plugins: [Antd] } })
    await w.vm.onClear()
    const upd = w.emitted('update:value')
    const clr = w.emitted('clear')
    expect(upd && upd[0][0]).toBe('')
    expect(clr).toBeTruthy()
  })
})
