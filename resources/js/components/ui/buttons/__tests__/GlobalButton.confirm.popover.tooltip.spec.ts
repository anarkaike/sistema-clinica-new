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
        'a-tooltip': { name: 'a-tooltip', props: ['title','placement','mouseEnterDelay'], template: '<div class="tooltip" :data-title="title"><slot /></div>' },
        'a-button': { name: 'a-button', template: '<button v-bind="$attrs"><slot /><slot name="icon" /></button>' }
      }
    }
  })
}

describe('GlobalButton confirm+popover + tooltip', () => {
  it('tooltip renderiza com confirm+popover', async () => {
    const w = mountWith({ label: 'Ações', confirm: true, popover: true, tooltip: 'Ajuda' })
    const tip = w.find('.tooltip')
    expect(tip.exists()).toBe(true)
    expect(tip.attributes('data-title')).toBe('Ajuda')
    await w.vm.onClick()
    expect(w.find('.custom-pop').exists()).toBe(true)
  })
})

