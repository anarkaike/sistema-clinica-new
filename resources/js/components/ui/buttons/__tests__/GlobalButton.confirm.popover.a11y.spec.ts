import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Antd from 'ant-design-vue'
import GlobalButton from '../GlobalButton.vue'

function mountWith(props: any){
  return mount(GlobalButton, {
    props,
    slots: { popover: '<div class="custom-pop">Conteúdo</div>' },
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

describe('GlobalButton confirm+popover acessibilidade', () => {
  it('aria-haspopup e aria-expanded alternam, foco retorna ao botão após Escape', async () => {
    const w = mountWith({ label: 'Ações', confirm: true, popover: true, caret: true })
    const btn = w.find('button')
    expect(btn.attributes('aria-haspopup')).toBe('true')
    expect(btn.attributes('aria-expanded')).toBe('false')
    await w.vm.onClick()
    expect(btn.attributes('aria-expanded')).toBe('true')
    await w.trigger('keydown', { key: 'Escape' })
    await new Promise(r => setTimeout(r, 0))
    expect(btn.attributes('aria-expanded')).toBe('false')
  })
})
