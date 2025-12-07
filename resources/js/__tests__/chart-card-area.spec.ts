import { mount } from '@vue/test-utils'
import ChartCardArea from '../components/charts/ChartCardArea.vue'

describe('ChartCardArea', () => {
  it('renderiza título e legendas', () => {
    const wrapper = mount(ChartCardArea, {
      props: {
        title: 'Evolução Semanal',
        series: [
          { name: 'Agendamentos', data: [1,2,3] },
          { name: 'Confirmados', data: [1,1,2] }
        ],
        options: { xaxis: { categories: ['Dom','Seg','Ter'] } },
        height: 200
      },
      global: {
        components: { apexchart: { template: '<div class="apexchart" />' } }
      }
    })
    expect(wrapper.text()).toContain('Evolução Semanal')
    const pills = wrapper.findAll('[class*="rounded-full bg-neutral-100"]')
    expect(pills.length).toBe(2)
  })
})

