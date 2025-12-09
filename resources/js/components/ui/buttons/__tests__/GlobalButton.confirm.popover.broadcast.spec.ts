import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Antd from 'ant-design-vue'
import GlobalButton from '../GlobalButton.vue'

function mountWith(props: any){
  return mount(GlobalButton, {
    props,
    slots: { popover: '<div class="custom-pop">X</div>' },
    global: {
      plugins: [Antd],
      stubs: {
        Icon: { template: '<i />' },
        'a-popover': { name: 'a-popover', props: ['open'], template: '<div><slot name="content" /><slot /></div>' },
        'a-button': { name: 'a-button', template: '<button v-bind="$attrs"><slot /><slot name="icon" /></button>' }
      }
    }
  })
}

describe('GlobalButton confirm+popover broadcast', () => {
  it('abrir um fecha o outro com confirm+popover', async () => {
    const a = mountWith({ label: 'A', confirm: true, popover: true, caret: true })
    const b = mountWith({ label: 'B', confirm: true, popover: true, caret: true })
    await a.vm.onClick()
    expect(a.vm.open).toBe(true)
    expect(a.vm.caretClass).toContain('rotate-180')
    await b.vm.onClick()
    expect(b.vm.open).toBe(true)
    expect(a.vm.open).toBe(false)
    expect(a.vm.caretClass).toContain('rotate-0')
  })
})

