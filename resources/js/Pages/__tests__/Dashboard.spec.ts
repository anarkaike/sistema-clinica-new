import { mount } from '@vue/test-utils'
import Dashboard from '../Dashboard.vue'
import GlobalButton from '../../components/ui/buttons/GlobalButton.vue'
import { createPinia } from 'pinia'
vi.mock('../stores/auth', () => ({
  useAuthStore: () => ({ setSession: vi.fn() })
}))

describe('Dashboard – Botões de ação', () => {
  it('renderiza Gerar Relatório com ícone e Atualizar com ícone', () => {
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

    const buttons = wrapper.findAllComponents(GlobalButton)
    expect(buttons.length).toBeGreaterThanOrEqual(2)

    const gerar = buttons.find(b => b.props('label') === 'Gerar Relatório')!
    expect(gerar.exists()).toBe(true)
    expect(gerar.props('icon')).toBe('FileDown')

    const atualizar = buttons.find(b => b.props('label') === 'Atualizar')!
    expect(atualizar.exists()).toBe(true)
    expect(atualizar.props('icon')).toBe('RefreshCw')
  })
})
