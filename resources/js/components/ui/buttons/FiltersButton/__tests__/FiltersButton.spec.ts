import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import FiltersButton from '../FiltersButton.vue'

describe('FiltersButton', () => {
  function mountWith(){
    const categories = [ { key:'status', label:'Status', icon:'Tag', type:'options', selection:'single', options:[{ value:'ativo', label:'Ativo' }, { value:'inativo', label:'Inativo' }]} ]
    const counts = { status: { ativo: 5, inativo: 2 } }
    return mount(FiltersButton, {
      props: { categories, modelValue: {}, counts },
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
    const statusTab = panel.findAll('button').find(b => b.text() === 'Status')
    await statusTab?.trigger('click')
    const optButtons = panel.findAll('button').filter(b => b.text().includes('Ativo') || b.text().includes('Inativo'))
    expect(optButtons.some(b => b.text().includes('5'))).toBe(true)
    expect(optButtons.some(b => b.text().includes('2'))).toBe(true)
  })
})
