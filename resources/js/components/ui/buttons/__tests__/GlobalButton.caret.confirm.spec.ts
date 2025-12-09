import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Antd from 'ant-design-vue'
import GlobalButton from '../GlobalButton.vue'

describe('GlobalButton caret with confirm', () => {
  it('has caret quando confirm=true e caret=true, alterna ao abrir/fechar', async () => {
    const w = mount(GlobalButton, { props: { label: 'Excluir', confirm: true, caret: true }, global: { plugins: [Antd] } })
    expect(w.vm.hasCaret).toBe(true)
    expect(w.vm.caretClass).toContain('rotate-0')
    await w.vm.onClick()
    expect(w.vm.caretClass).toContain('rotate-180')
    await w.vm.onClick()
    expect(w.vm.caretClass).toContain('rotate-0')
  })

  it('confirmAction emite confirm e fecha', async () => {
    const w = mount(GlobalButton, { props: { label: 'Excluir', confirm: true }, global: { plugins: [Antd] } })
    await w.vm.onClick()
    await w.vm.confirmAction()
    expect(w.emitted('confirm')).toBeTruthy()
    expect(w.vm.caretClass).toContain('rotate-0')
  })
})
