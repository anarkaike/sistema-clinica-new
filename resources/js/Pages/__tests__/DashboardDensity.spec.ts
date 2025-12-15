import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import Dashboard from '../Dashboard.vue'
import { createPinia, setActivePinia } from 'pinia'

vi.mock('../stores/auth', () => ({
  useAuthStore: () => ({ setSession: () => {} })
}))
vi.mock('@inertiajs/vue3', () => ({
  usePage: () => ({ props: {} }),
  router: { visit: () => {}, post: () => {} }
}))

const AppShellStub = { template: '<div><slot name="header-actions" /><slot /><slot name="body-content" /></div>' }
const GlobalButtonStub = { template: '<button data-testid="toggle" @click="$emit(\'click\')"></button>' }

describe('Dashboard - densidade de cards', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })
  it('alterna classes de colunas entre normal e compact', async () => {
    const wrapper = mount(Dashboard, {
      global: {
        stubs: {
          AppShell: AppShellStub,
          Icon: { template: '<i></i>' },
          ChartCardLine: true,
          ChartCardDonut: true,
          ChartCardBar: true,
          PeriodPickerButton: true,
          GlobalButton: GlobalButtonStub,
          apexchart: true
        }
      }
    })
    const getFirstStatClassAttr = () => {
      const header = wrapper.findAll('[data-testid="card-header"]')[0]
      const rootEl = header ? (header.element.parentElement as HTMLElement) : null
      return rootEl ? String(rootEl.className) : ''
    }

    const initialClass = getFirstStatClassAttr()
    expect(initialClass).toMatch(/col-span-12/)

    await wrapper.find('[data-testid="toggle"]').trigger('click')
    await wrapper.vm.$nextTick()

    const compactClass = getFirstStatClassAttr()
    expect(compactClass).toMatch(/col-span-3/)
  })
})
