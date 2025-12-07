import { mount } from '@vue/test-utils'
import Dashboard from '../Dashboard.vue'
import GlobalButton from '../../components/ui/GlobalButton.vue'
import { createPinia } from 'pinia'
vi.mock('../stores/auth', () => ({
  useAuthStore: () => ({ setSession: vi.fn() })
}))

describe('Dashboard – Botão Gerar Relatório', () => {
  it('renderiza GlobalButton com label correto', () => {
    const wrapper = mount(Dashboard, {
      global: {
        stubs: {
          AppShell: { template: '<div><slot /></div>' },
          PageHeader: { template: '<div><slot name="actions" /></div>' },
          StatCard: true,
          ChartCardLine: true,
          ChartCardDonut: true,
          ChartCardBar: true,
          PeriodPickerButton: true,
          'a-button': { template: '<button><slot /></button>' },
          'a-popover': { template: '<div><slot /><slot name="content" /></div>' },
        },
        components: { GlobalButton },
        plugins: [createPinia()],
      },
    })

    const btnComp = wrapper.findComponent(GlobalButton)
    expect(btnComp.exists()).toBe(true)
    expect(btnComp.props('label')).toBe('Gerar Relatório')

    const htmlButton = wrapper.find('button')
    expect(htmlButton.exists()).toBe(true)
    expect(htmlButton.text()).toContain('Gerar Relatório')
  })
})
