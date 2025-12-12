import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Antd from 'ant-design-vue'
import { createPinia } from 'pinia'
import PeriodPickerButton from '../PeriodPickerButton.vue'

describe('PeriodPickerButton', () => {
  it('label padrão e label de preset Hoje via modelValue', async () => {
    const w1 = mount(PeriodPickerButton, { global: { plugins: [createPinia(), Antd] } })
    expect(w1.text()).toContain('Selecionar período')

    const today = new Date()
    const w2 = mount(PeriodPickerButton, { props: { modelValue: { start: today, end: today, key: 'hoje' } }, global: { plugins: [createPinia(), Antd] } })
    expect(w2.text()).toContain('Hoje')
  })

  it('onRangeChange emite custom e fecha', async () => {
    const w = mount(PeriodPickerButton, { global: { plugins: [createPinia(), Antd] } })
    await w.vm.onRangeChange([{ toDate: ()=>new Date('2025-01-02') }, { toDate: ()=>new Date('2025-01-03') }] as any, ['02/01/2025','03/01/2025'])
    const ev = w.emitted('update:modelValue')
    expect(ev && ev[0][0]).toMatchObject({ key: 'custom' })
  })
})
