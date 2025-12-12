import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Antd from 'ant-design-vue'
import { createPinia } from 'pinia'
import dayjs from 'dayjs'
import PeriodPickerButton from '@components/ui/buttons/PeriodPickerButton.vue'

describe('PeriodPickerButton', () => {
  it('renderiza o label padrão', () => {
    const w = mount(PeriodPickerButton, { global: { plugins: [createPinia(), Antd] } })
    expect(w.text()).toContain('Selecionar período')
  })
  it('emite update ao aplicar preset Hoje', async () => {
    const w = mount(PeriodPickerButton, { global: { plugins: [createPinia(), Antd] } })
    await w.vm.applyPreset({ key:'hoje', label:'Hoje', hint:'', range:[dayjs().startOf('day'), dayjs().endOf('day')] })
    const ev = w.emitted('update:modelValue')
    expect(ev && ev[0][0]).toHaveProperty('start')
    expect(ev && ev[0][0]).toHaveProperty('end')
  })
})
