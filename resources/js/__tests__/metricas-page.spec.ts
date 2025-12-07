import { mount } from '@vue/test-utils'
import Metricas from '../Pages/Metricas.vue'

const stub = (name: string) => ({ name, props: ['title','subtitle'], template: `<div class="${name}">{{ title }}<slot/></div>` })

describe('Página Métricas', () => {
  it('exibe cabeçalho e blocos principais', () => {
    const wrapper = mount(Metricas, {
      global: {
        stubs: {
          AppShell: stub('AppShell'),
          PageHeader: { name: 'PageHeader', props: ['title','subtitle'], template: '<div class="PageHeader">{{ title }}<slot name="actions"/></div>' },
          Card: stub('Card'),
          StatCard: stub('StatCard'),
          ChartCardArea: stub('ChartCardArea'),
          ChartCardBar: stub('ChartCardBar'),
          PeriodPickerButton: stub('PeriodPickerButton'),
          Pagination: stub('Pagination'),
          GlobalButton: { name: 'GlobalButton', props: ['label'], template: '<div class="GlobalButton">{{ label }}</div>' },
          Icon: stub('Icon'),
          'a-button': stub('a-button'),
          'a-select': stub('a-select'),
          'a-select-option': stub('a-select-option')
        }
      }
    })
    expect(wrapper.text()).toContain('Métricas Operacionais')
    expect(wrapper.text()).toContain('Atualizar')
    expect(wrapper.text()).toContain('Gerar Relatório')
    expect(wrapper.findAllComponents({ name: 'StatCard' }).length).toBeGreaterThan(0)
    expect(wrapper.findAllComponents({ name: 'ChartCardArea' }).length).toBe(1)
    expect(wrapper.findAllComponents({ name: 'ChartCardBar' }).length).toBe(1)
  })
})
