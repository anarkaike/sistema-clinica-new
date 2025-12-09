import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Antd from 'ant-design-vue'
import GlobalButton from '../GlobalButton.vue'

describe('GlobalButton popover/caret', () => {
  it('caret aparece com popover e alterna rotação ao abrir/fechar', async () => {
    const w = mount(GlobalButton, { props: { label: 'Opções', popover: true, caret: true }, global: { plugins: [Antd] } })
    expect(w.vm.hasCaret).toBe(true)
    expect(w.vm.caretClass).toContain('rotate-0')
    await w.vm.onClick()
    expect(w.vm.caretClass).toContain('rotate-180')
    await w.vm.onClick()
    expect(w.vm.caretClass).toContain('rotate-0')
  })

  it('click em modo básico emite evento e não tem caret', async () => {
    const w = mount(GlobalButton, { props: { label: 'Ação' }, global: { plugins: [Antd] } })
    expect(w.vm.hasCaret).toBe(false)
    await w.vm.onClick()
    expect(w.emitted('click')).toBeTruthy()
  })

  it('caret pode ser ocultado mesmo com popover', () => {
    const w = mount(GlobalButton, { props: { popover: true, caret: false }, global: { plugins: [Antd] } })
    expect(w.vm.hasCaret).toBe(false)
  })
})

