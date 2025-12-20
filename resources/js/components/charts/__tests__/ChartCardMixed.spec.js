import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ChartCardMixed from '../ChartCardMixed.vue'
import { i18n } from '../../../i18n'

describe('ChartCardMixed', () => {
  it('renderiza mixed com série coluna e linha', () => {
    const series = [
      { name: 'Entradas', type: 'column', data: [0,0,0,5000,0,600] },
      { name: 'Saldo', type: 'line', data: [0,0,0,4800,4800,6000] }
    ]
    const options = { xaxis: { categories: ['jul','ago','set','out','nov','dez'] } }
    const wrapper = mount(ChartCardMixed, { props: { title: i18n.global.t('Charts.Tests.ChartCardMixed.spec.heading.fluxo_de_caixa'), series, options }, global: { plugins: [i18n], stubs: { apexchart: true } } })
    expect(wrapper.text()).toContain('Fluxo de caixa')
  })
})

