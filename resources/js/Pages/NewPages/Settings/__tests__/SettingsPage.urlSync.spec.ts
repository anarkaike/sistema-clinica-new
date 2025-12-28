import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import SettingsPage from '../SettingsPage.vue'
import CompanySettingsTab from '../tabs/CompanySettingsTab.vue'
import ApiKeysSettingsTab from '../tabs/ApiKeysSettingsTab.vue'

vi.mock('@inertiajs/vue3', () => ({
  usePage: () => ({ props: { auth: { user: { id: 1, name: 'Teste', business_id: 1 } } } }),
  router: { visit: vi.fn(), get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() }
}))

describe('SettingsPage URL sync with tab', () => {
  it('lê ?tab da URL ao montar e seleciona a aba', async () => {
    window.history.replaceState({}, '', '/configuracoes?tab=empresa')
    const wrapper = mount(SettingsPage, {
      global: {
        stubs: {
          AppShell: { template: '<div><slot name="header-actions" /><slot name="body-content" /><slot name="footer-content" /></div>' }
        }
      }
    })
    await nextTick()
    await nextTick()
    expect(wrapper.findComponent(CompanySettingsTab).exists()).toBe(true)
  })

  it('atualiza ?tab na URL ao trocar de aba nas tabs desktop', async () => {
    window.history.replaceState({}, '', '/configuracoes')
    const wrapper = mount(SettingsPage, {
      global: {
        stubs: {
          AppShell: { template: '<div><slot name="header-actions" /><slot name="body-content" /><slot name="footer-content" /></div>' }
        }
      }
    })
    const tabsComp = wrapper.findComponent({ name: 'ATabs' })
    expect(tabsComp.exists()).toBe(true)
    tabsComp.vm.$emit('update:activeKey', 'api')
    await Promise.resolve()
    const url = new URL(window.location.href)
    expect(url.searchParams.get('tab')).toBe('api')
    expect(wrapper.findComponent(ApiKeysSettingsTab).exists()).toBe(true)
  })
})
