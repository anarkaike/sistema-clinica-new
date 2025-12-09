import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Antd from 'ant-design-vue'
import GlobalButton from '../GlobalButton.vue'

describe('GlobalButton basic', () => {
  it('emite click no modo básico (sem popover/confirm)', async () => {
    const w = mount(GlobalButton, { props: { label: 'Teste' }, global: { plugins: [Antd] } })
    await w.vm.onClick()
    expect(w.emitted('click')).toBeTruthy()
  })

  it('confirm: abre e confirma', async () => {
    const w = mount(GlobalButton, { props: { label: 'Excluir', confirm: true }, global: { plugins: [Antd] } })
    await w.vm.onClick()
    await w.vm.confirmAction()
    expect(w.emitted('confirm')).toBeTruthy()
  })

  it('disabledClass e iconClass refletem props', () => {
    const w = mount(GlobalButton, { props: { disabled: true, rotated: true }, global: { plugins: [Antd] } })
    expect(w.vm.disabledClass).toContain('pointer-events-none')
    expect(w.vm.iconClass).toContain('rotate-180')
  })
})

