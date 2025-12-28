import { mount } from '@vue/test-utils'
import DashboardTab from '../DashboardTab.vue'

vi.mock('vue-i18n', () => ({
  useI18n: () => ({
    t: (key: string) => {
      const map: Record<string, string> = {
        'components.dashboard.appearanceSoft': 'Appearance: soft (default)',
        'components.dashboard.appearanceSolid': 'Appearance: solid',
        'components.dashboard.appearanceOutline': 'Appearance: outline',
        'components.dashboard.appearanceGhost': 'Appearance: ghost',
      }
      return map[key] || key
    }
  })
}))

describe('/componentes DashboardTab appearances', () => {
  it('renderiza linhas para soft, solid, outline e ghost', () => {
    const wrapper = mount(DashboardTab, {
      global: {
        stubs: {
          StatCard: true,
          ChartCardLine: true,
          ChartCardDonut: true,
          ChartCardBar: true,
          ChartCardMixed: true,
          SessionHeader: true,
        }
      }
    })
    const text = wrapper.text()
    expect(text).toContain('Appearance: soft (default)')
    expect(text).toContain('Appearance: solid')
    expect(text).toContain('Appearance: outline')
    expect(text).toContain('Appearance: ghost')
  })
})
