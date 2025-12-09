import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Antd from 'ant-design-vue'
import GlobalButton from '../GlobalButton.vue'

describe('GlobalButton broadcast', () => {
  it('abrir um fecha os demais via broadcast', async () => {
    const a = mount(GlobalButton, { props: { label: 'A', popover: true, caret: true }, global: { plugins: [Antd] } })
    const b = mount(GlobalButton, { props: { label: 'B', popover: true, caret: true }, global: { plugins: [Antd] } })
    expect(a.vm.caretClass).toContain('rotate-0')
    expect(b.vm.caretClass).toContain('rotate-0')
    await a.vm.onClick()
    expect(a.vm.caretClass).toContain('rotate-180')
    await b.vm.onClick()
    expect(b.vm.caretClass).toContain('rotate-180')
    expect(a.vm.caretClass).toContain('rotate-0')
  })
})

