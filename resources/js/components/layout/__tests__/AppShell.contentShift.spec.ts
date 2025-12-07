import { mount } from '@vue/test-utils'
import { vi } from 'vitest'
import { nextTick } from 'vue'
import AppShell from '../AppShell.vue'

vi.mock('@inertiajs/vue3', () => ({
  usePage: () => ({ props: { auth: { user: { name: 'Teste' } } } }),
  router: { post: vi.fn(), visit: vi.fn() }
}))

describe('AppShell contentShift', () => {
  it('aplica ml-16 no mobile quando sidebar expandida ou animando', async () => {
    localStorage.setItem('ui:sidebarCollapsed', 'false')
    const wrapper = mount(AppShell, { slots: { default: { template: '<div />' } } })
    await nextTick()
    const content = wrapper.find('div.flex-1.flex.flex-col.min-w-0')
    expect(content.classes()).toContain('ml-16')
  })

  it('remove ml-16 quando colapsada e não animando', async () => {
    localStorage.setItem('ui:sidebarCollapsed', 'true')
    const wrapper = mount(AppShell, { slots: { default: { template: '<div />' } } })
    await nextTick()
    const content = wrapper.find('div.flex-1.flex.flex-col.min-w-0')
    expect(content.classes().includes('ml-16')).toBe(false)
  })
})
