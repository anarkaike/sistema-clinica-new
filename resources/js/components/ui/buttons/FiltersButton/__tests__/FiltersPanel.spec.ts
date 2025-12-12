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
    expect((emits?.length || 0)).toBeGreaterThan(0)
  })

  it('define data e limpa', async () => {
    const w = mount(FiltersPanel, {
      props: { categories: [{ key:'quando', label:'Data', type:'date' }], modelValue: {} },
      global: { stubs: { Icon: { template: '<i />' }, 'a-button': { template:'<button><slot /></button>' }, 'a-date-picker': { template:'<input />' } } }
    })
    const tab = w.findAll('button').find(b => b.text() === 'Data')
    await tab?.trigger('click')
    await w.vm.onDateChange('2025-01-01')
    expect(w.emitted('update:modelValue')?.[0]?.[0]?.quando).toBe('2025-01-01')
    const clear = w.findAll('button').find(b => b.text().includes('Limpar'))
    await clear?.trigger('click')
    const last = w.emitted('update:modelValue')?.pop()?.[0]
    expect(last?.quando).toBe('')
  })

  it('define hora e limpa', async () => {
    const w = mount(FiltersPanel, {
      props: { categories: [{ key:'hora', label:'Hora', type:'time' }], modelValue: {} },
      global: { stubs: { Icon: { template: '<i />' }, 'a-button': { template:'<button><slot /></button>' }, 'a-time-picker': { template:'<input />' } } }
    })
    const tab = w.findAll('button').find(b => b.text() === 'Hora')
    await tab?.trigger('click')
    await w.vm.onTimeChange({ format: () => '13:30' } as any)
    expect(w.emitted('update:modelValue')?.[0]?.[0]?.hora).toBe('13:30')
  })

  it('define período via preset', async () => {
    const w = mount(FiltersPanel, {
      props: { categories: [{ key:'periodo', label:'Período', type:'period' }], modelValue: {} },
      global: { stubs: { Icon: { template: '<i />' }, 'a-button': { template:'<button><slot /></button>' }, 'a-range-picker': { template:'<input />' } } }
    })
    const tab = w.findAll('button').find(b => b.text() === 'Período')
    await tab?.trigger('click')
    const preset = w.findAll('button').find(b => b.text().includes('Hoje'))
    await preset?.trigger('click')
    const em = w.emitted('update:modelValue')
    const last = em?.[em.length-1]?.[0]
    expect(Array.isArray(last?.periodo)).toBe(true)
    expect(last?.periodo?.length).toBe(2)
  })

  it('define intervalo de hora e aplica', async () => {
    const w = mount(FiltersPanel, {
      props: { categories: [{ key:'janela', label:'Janela', type:'time_range' }], modelValue: {} },
      global: { stubs: { Icon: { template: '<i />' }, 'a-button': { template:'<button><slot /></button>' }, 'a-time-picker': { template:'<input />' } } }
    })
    const tab = w.findAll('button').find(b => b.text() === 'Janela')
    await tab?.trigger('click')
    await w.vm.onStartTimeChange({ format: () => '09:00' } as any)
    await w.vm.onEndTimeChange({ format: () => '18:00' } as any)
    await w.vm.applyTimeRange()
    const last = w.emitted('update:modelValue')?.pop()?.[0]
    expect(Array.isArray(last?.janela) || typeof last?.janela === 'object').toBe(true)
  })

  it('adiciona múltiplas horas no tipo hours', async () => {
    const w = mount(FiltersPanel, {
      props: { categories: [{ key:'horas', label:'Horas', type:'hours' }], modelValue: {} },
      global: { stubs: { Icon: { template: '<i />' }, 'a-button': { template:'<button><slot /></button>' }, 'a-time-picker': { template:'<input />' } } }
    })
    const tab = w.findAll('button').find(b => b.text() === 'Horas')
    await tab?.trigger('click')
    await w.vm.onAddHourChange({ format: () => '08:00' } as any)
    await w.vm.addHour()
    await w.vm.onAddHourChange({ format: () => '10:30' } as any)
    await w.vm.addHour()
    const last = w.emitted('update:modelValue')?.pop()?.[0]
    expect(last?.horas).toEqual(['08:00','10:30'])
  })
})
