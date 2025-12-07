import { mount } from '@vue/test-utils'
import { nextTick, defineComponent } from 'vue'
import Sidebar from '../Sidebar.vue'
import AppShell from '../AppShell.vue'

vi.mock('@inertiajs/vue3', () => ({
  usePage: () => ({ props: { auth: { user: { name: 'Teste' } } } }),
  router: { post: vi.fn(), visit: vi.fn() }
}))

describe('Sidebar mobile overlay', () => {
  it('usa fixed e w-64 quando não colapsado (mobile)', () => {
    const wrapper = mount(Sidebar, { props: { items: [], collapsed: false } })
    const aside = wrapper.find('aside')
    expect(aside.classes()).toContain('fixed')
    expect(aside.classes()).toContain('w-64')
    expect(aside.classes()).toContain('z-50')
  })

  it('usa relative e w-16 quando colapsado (mobile ícones)', () => {
    const wrapper = mount(Sidebar, { props: { items: [], collapsed: true } })
    const aside = wrapper.find('aside')
    expect(aside.classes()).toContain('relative')
    expect(aside.classes()).toContain('w-16')
  })
})

describe('AppShell backdrop', () => {
  it('exibe backdrop no mobile quando sidebar expandida e fecha ao clique após animação', async () => {
    vi.useFakeTimers()
    localStorage.setItem('ui:sidebarCollapsed', 'false')
    const wrapper = mount(AppShell, {
      slots: { default: defineComponent({ template: '<div />' }) }
    })
    await nextTick()
    const backdrop = () => wrapper.find('[class*="bg-black/40"]')
    expect(backdrop().exists()).toBe(true)
    await backdrop().trigger('click')
    vi.advanceTimersByTime(300)
    await nextTick()
    expect(backdrop().exists()).toBe(false)
  })
})
