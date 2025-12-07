import { mount } from '@vue/test-utils'
import Relatorios from '../Pages/Relatorios.vue'

describe('Página /relatorios', () => {
  it('renderiza cabeçalho e ações', () => {
    const wrapper = mount(Relatorios, {
      global: {
        stubs: {
          AppShell: { template: '<div><slot /></div>' },
          PageHeader: { template: '<div><h1>{{ title }}</h1><slot name="actions" /><slot /></div>', props: ['title','subtitle'] },
          PeriodPickerButton: { template: '<div class="period-picker">picker</div>' },
          GlobalButton: { template: '<button>Exportar PDF</button>' },
          StatCard: { template: '<div><slot />StatCard</div>', props: ['title','value'] },
          Card: { template: '<div><slot name="title" /><slot /></div>' },
          ChartCardArea: { template: '<div>chart-area</div>' },
          ChartCardDonut: { template: '<div>chart-donut</div>' },
          ChartCardBar: { template: '<div>chart-bar</div>' },
          Badge: { template: '<span>Top</span>' }
        }
      }
    })

    expect(wrapper.text()).toContain('Relatórios')
    expect(wrapper.text()).toContain('Exportar PDF')
  })

  it('renderiza KPIs principais', () => {
    const wrapper = mount(Relatorios, {
      global: {
        stubs: {
          AppShell: { template: '<div><slot /></div>' },
          PageHeader: { template: '<div><h1>{{ title }}</h1><slot name="actions" /><slot /></div>', props: ['title','subtitle'] },
          PeriodPickerButton: { template: '<div />' },
          GlobalButton: { template: '<button>Exportar PDF</button>' },
          StatCard: { template: '<div class="stat"><slot />{{ title }}</div>', props: ['title','value'] },
          Card: { template: '<div><slot name="title" /><slot /></div>' },
          ChartCardArea: { template: '<div />' },
          ChartCardDonut: { template: '<div />' },
          ChartCardBar: { template: '<div />' },
          Badge: { template: '<span>Top</span>' }
        }
      }
    })
    const text = wrapper.text()
    expect(text).toContain('Receita Total')
    expect(text).toContain('Agendamentos')
    expect(text).toContain('Novos Pacientes')
    expect(text).toContain('Ticket Médio')
  })
})
