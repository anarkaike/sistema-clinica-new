import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ChartCardMixed from '../ChartCardMixed.vue'

describe('ChartCardMixed', () => {
  it('renderiza mixed com série coluna e linha', () => {
    const series = [
      { name: 'Entradas', type: 'column', data: [0,0,0,5000,0,600] },
      { name: 'Saldo', type: 'line', data: [0,0,0,4800,4800,6000] }
    ]
    const options = { xaxis: { categories: ['jul','ago','set','out','nov','dez'] } }
    const wrapper = mount(ChartCardMixed, { props: { title: 'Fluxo de caixa', series, options }, global: { stubs: { apexchart: true } } })
    expect(wrapper.text()).toContain('Fluxo de caixa')
  })
})

