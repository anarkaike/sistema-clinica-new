import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Antd from 'ant-design-vue'
import { createPinia } from 'pinia'
import dayjs from 'dayjs'
import PeriodPickerButton from '../PeriodPickerButton.vue'

describe('PeriodPickerButton presets', () => {
  it('label para Este mês e Este ano via modelValue', () => {
    const startMonth = dayjs().startOf('month').toDate()
    const endMonth = dayjs().endOf('month').toDate()
    const w1 = mount(PeriodPickerButton, { props: { modelValue: { start: startMonth, end: endMonth, key: 'mes' } }, global: { plugins: [createPinia(), Antd] } })
    expect(w1.text()).toContain('Este Mês')

    const startYear = dayjs().startOf('year').toDate()
    const endYear = dayjs().endOf('year').toDate()
    const w2 = mount(PeriodPickerButton, { props: { modelValue: { start: startYear, end: endYear, key: 'ano' } }, global: { plugins: [createPinia(), Antd] } })
    expect(w2.text()).toContain('Este Ano')
  })

  it('label para Últimos 7 dias via modelValue', () => {
    const start = dayjs().subtract(6, 'day').startOf('day').toDate()
    const end = dayjs().endOf('day').toDate()
    const w = mount(PeriodPickerButton, { props: { modelValue: { start, end, key: 'ult_7' } }, global: { plugins: [createPinia(), Antd] } })
    expect(w.text()).toContain('Últimos 7 dias')
  })
})
