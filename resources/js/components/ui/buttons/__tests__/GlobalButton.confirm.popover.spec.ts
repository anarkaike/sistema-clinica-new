import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Antd from 'ant-design-vue'
import GlobalButton from '../GlobalButton.vue'

function mountWithSlots(props: any){
  return mount(GlobalButton, {
    props,
    slots: {
      popover: '<div class="custom-pop">Conteúdo Popover</div>'
    },
    global: {
      plugins: [Antd],
      stubs: {
        Icon: { template: '<i />' },
        'a-popover': { name: 'a-popover', props: ['open'], template: '<div><slot name="content" /><slot /></div>' },
        'a-tooltip': { name: 'a-tooltip', props: ['title','placement','mouseEnterDelay'], template: '<div class="tooltip" :data-title="title"><slot /></div>' },
        'a-button': { name: 'a-button', template: '<button v-bind="$attrs"><slot /><slot name="icon" /></button>' }
      }
    }
  })
}

describe('GlobalButton confirm+popover combinado', () => {
  it('prioriza conteúdo de popover quando ambos estão ativos', async () => {
    const w = mountWithSlots({ label: 'Ações', popover: true, confirm: true, caret: true })
    expect(w.vm.hasCaret).toBe(true)
    const btn = w.find('button')
    expect(btn.attributes('aria-expanded')).toBe('false')
    await w.vm.onClick()
    expect(btn.attributes('aria-expanded')).toBe('true')
    expect(w.find('.custom-pop').exists()).toBe(true)
    expect(w.text()).not.toContain('Tem certeza desta ação?')
    expect(w.vm.caretClass).toContain('rotate-180')
    await w.vm.onClick()
    expect(w.vm.caretClass).toContain('rotate-0')
  })

  it('Escape fecha quando aberto', async () => {
    const w = mountWithSlots({ label: 'Ações', popover: true, confirm: true })
    await w.vm.onClick()
    expect(w.vm.open).toBe(true)
    await w.trigger('keydown', { key: 'Escape' })
    expect(w.vm.open).toBe(false)
  })
})

