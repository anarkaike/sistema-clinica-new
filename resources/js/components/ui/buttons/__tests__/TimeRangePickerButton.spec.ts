import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Antd from 'ant-design-vue'
import TimeRangePickerButton from '../TimeRangePickerButton.vue'

describe('TimeRangePickerButton', () => {
  it('label padrão e com start/end', () => {
    const w1 = mount(TimeRangePickerButton, { global: { plugins: [Antd] } })
    expect(w1.text()).toContain('Intervalo de Horário')
    const w2 = mount(TimeRangePickerButton, { props: { start: '09:00', end: '17:30' }, global: { plugins: [Antd] } })
    expect(w2.text()).toContain('09:00 - 17:30')
  })

  it('clear e apply emitem corretamente', async () => {
    const w = mount(TimeRangePickerButton, { props: { start: '09:00' }, global: { plugins: [Antd] } })
    await w.vm.onApply()
    let upd = w.emitted('update:start')
    let upd2 = w.emitted('update:end')
    expect(upd && upd[0][0]).toBe('09:00')
    expect(upd2 && upd2[0][0]).toBe('')

    await w.vm.onClear()
    upd = w.emitted('update:start')
    upd2 = w.emitted('update:end')
    const clr = w.emitted('clear')
    expect(upd && upd[1][0]).toBe('')
    expect(upd2 && upd2[1][0]).toBe('')
    expect(clr).toBeTruthy()
  })
})

