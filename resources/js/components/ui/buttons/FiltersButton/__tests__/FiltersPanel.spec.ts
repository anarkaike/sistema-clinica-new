import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import FiltersPanel from '../FiltersPanel.vue'

function mountPanel(model={}){
  const categories = [
    { key:'status', label:'Status', icon:'Tag', type:'options', selection:'single', options:[
      { value:'ativo', label:'Ativo', count:5 },
      { value:'inativo', label:'Inativo', count:2 }
    ] },
    { key:'perfil', label:'Perfil', icon:'Users', type:'options', selection:'multiple', searchable:true, options:[
      { value:'admin', label:'Administrador' },
      { value:'operador', label:'Operador' }
    ] }
  ]
  return mount(FiltersPanel, {
    props: { categories, modelValue: model },
    global: { stubs: { Icon: { template: '<i />' }, 'a-button': { template:'<button><slot /></button>' }, 'a-date-picker': { template:'<input />' }, 'a-time-picker': { template:'<input />' }, 'a-range-picker': { template:'<input />' } } }
  })
}

describe('FiltersPanel', () => {
  it('lista categorias e permite selecionar opção única', async () => {
    const w = mountPanel()
    const cats = w.findAll('button').filter(b => b.text().includes('Status'))
    await cats[0].trigger('click')
    const opt = w.findAll('button').find(b => b.text().includes('Ativo'))
    await opt?.trigger('click')
    const emits = w.emitted('update:modelValue')
    expect(emits?.[0]?.[0]?.status).toBe('ativo')
  })

  it('suporta seleção múltipla e limpar todos', async () => {
    const w = mountPanel()
    const perfilBtn = w.findAll('button').find(b => b.text() === 'Perfil')
    await perfilBtn?.trigger('click')
    const admin = w.findAll('button').find(b => b.text().includes('Administrador'))
    const operador = w.findAll('button').find(b => b.text().includes('Operador'))
    await admin?.trigger('click')
    await operador?.trigger('click')
    let emits = w.emitted('update:modelValue')
    const last = emits?.[emits.length-1]?.[0]
    expect(last?.perfil).toEqual(['admin','operador'])
    const clear = w.findAll('button').find(b => b.text().includes('Limpar filtros'))
    await clear?.trigger('click')
    emits = w.emitted('clear')
    expect(emits?.length).toBeGreaterThan(0)
  })
})

