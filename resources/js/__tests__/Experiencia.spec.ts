import { mount } from '@vue/test-utils'
import Experiencia from '@pages/NewPages/Dashboard/ExperiencePage.vue'
import ChartCardLine from '@components/charts/ChartCardLine.vue'
import ChartCardDonut from '@components/charts/ChartCardDonut.vue'

const appShellStub = { template: '<div><slot name="header-actions" /><slot name="body-content" /><slot /></div>' }

describe('Página Experiência', () => {
  test('renderiza títulos principais e seções', () => {
    const wrapper = mount(Experiencia, {
      global: {
        stubs: {
          AppShell: appShellStub,
          GlobalButton: true,
          StatCard: true,
          Pagination: true,
          Badge: true,
          Icon: true,
          apexchart: true,
        },
      }
    })
    expect(wrapper.text()).toContain('Experiência do Paciente')
    expect(wrapper.text()).toContain('Evolução do NPS')
    expect(wrapper.text()).toContain('Origem dos Pacientes')
    expect(wrapper.text()).toContain('Feedbacks Recentes')
  })

  test('passa séries e opções para gráficos', () => {
    const wrapper = mount(Experiencia, {
      global: {
        stubs: {
          AppShell: appShellStub,
          apexchart: true,
          ChartCardDonut,
          ChartCardLine,
        },
      }
    })
    const line = wrapper.findComponent(ChartCardLine)
    const donut = wrapper.findComponent(ChartCardDonut)
    expect(line.exists()).toBe(true)
    expect(donut.exists()).toBe(true)
    const lineProps = line.props()
    const donutProps = donut.props()
    expect(Array.isArray(lineProps.series)).toBe(true)
    expect((lineProps.series as any[]).length).toBeGreaterThan(0)
    expect(Array.isArray(donutProps.series)).toBe(true)
    expect((donutProps.options as any).labels.length).toBeGreaterThan(0)
  })
})
