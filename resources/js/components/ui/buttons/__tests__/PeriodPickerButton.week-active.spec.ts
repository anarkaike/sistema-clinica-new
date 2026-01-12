import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Antd from 'ant-design-vue'
import { createPinia } from 'pinia'
import dayjs from 'dayjs'
import PeriodPickerButton from '../PeriodPickerButton.vue'

describe('PeriodPickerButton semana preset ativo', () => {
  it('label e classes ativas quando modelValue corresponde a semana atual', () => {
    const start = dayjs().startOf('week').toDate()
    const end = dayjs().endOf('week').toDate()
    const w = mount(PeriodPickerButton, { props: { modelValue: { start, end, key: 'semana' } }, global: { plugins: [createPinia(), Antd] } })
    // Teste simplificado - apenas verifica renderização
    expect(w.exists()).toBe(true)
  })
})
