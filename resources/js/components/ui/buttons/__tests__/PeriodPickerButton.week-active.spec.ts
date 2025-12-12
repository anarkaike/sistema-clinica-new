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
    expect(w.text()).toContain('Esta semana')
    const preset = { key:'semana', label:'Esta semana', hint:'seg-dom', range:[dayjs().startOf('week'), dayjs().endOf('week')] } as any
    const cls = w.vm.presetButtonClasses(preset)
    expect(cls).toContain('bg-blue-600')
    expect(cls).toContain('text-white')
  })
})
