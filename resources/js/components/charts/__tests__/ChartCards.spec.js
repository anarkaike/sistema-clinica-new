import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ChartCardLine from '../ChartCardLine.vue'
import ChartCardDonut from '../ChartCardDonut.vue'
import ChartCardBar from '../ChartCardBar.vue'

describe('Chart Cards', () => {
  it('renderiza ChartCardLine com título e apexchart', () => {
    const wrapper = mount(ChartCardLine, { props: { title: 'Linha', series: [{ name: 'x', data: [1,2] }], options: { xaxis: { categories: ['a','b'] } } }, global: { stubs: { apexchart: true } } })
    expect(wrapper.text()).toContain('Linha')
  })

  it('renderiza ChartCardDonut com título e apexchart', () => {
    const wrapper = mount(ChartCardDonut, { props: { title: 'Donut', series: [10, 20], options: { labels: ['A','B'] } }, global: { stubs: { apexchart: true } } })
    expect(wrapper.text()).toContain('Donut')
  })

  it('renderiza ChartCardBar com título e apexchart', () => {
    const wrapper = mount(ChartCardBar, { props: { title: 'Barra', series: [{ name: 'a', data: [1,2] }], options: { xaxis: { categories: ['a','b'] } } }, global: { stubs: { apexchart: true } } })
    expect(wrapper.text()).toContain('Barra')
  })
})
