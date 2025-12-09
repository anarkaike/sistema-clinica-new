import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import FiltersButton from '../FiltersButton.vue'

describe('FiltersButton', () => {
  function mountWith(){
    const categories = [ { key:'status', label:'Status', icon:'Tag', type:'options', selection:'single', options:[{ value:'ativo', label:'Ativo' }]} ]
    return mount(FiltersButton, {
      props: { categories, modelValue: {} },
      global: {
        stubs: {
          Icon: { template: '<i />' },
          'a-button': { name:'a-button', template:'<button v-bind="$attrs"><slot /><slot name="icon" /></button>' },
          'a-popover': { name:'a-popover', template:'<div><slot name="content" /><slot /></div>' }
        }
      }
    })
  }

  it('renderiza botão e conteúdo do popover com painel', async () => {
    const w = mountWith()
    const btn = w.find('button')
    expect(btn.exists()).toBe(true)
    const panel = w.findComponent({ name: 'FiltersPanel' })
    expect(panel.exists()).toBe(true)
  })
})

