import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import Sidebar from '../Sidebar.vue'

describe('Header brand visibilidade durante animação', () => {
  it('oculta durante expansão e mostra após', async () => {
    vi.useFakeTimers()
    const wrapper = mount(Sidebar, { props: { items: [], collapsed: true } })
    await wrapper.setProps({ collapsed: false })
    await nextTick()
    const brand = () => wrapper.find('div.leading-tight')
    expect(brand().exists()).toBe(false)
    vi.advanceTimersByTime(300)
    await nextTick()
    expect(brand().exists()).toBe(true)
  })

  it('oculta durante retração e permanece oculto após', async () => {
    vi.useFakeTimers()
    const wrapper = mount(Sidebar, { props: { items: [], collapsed: false } })
    await wrapper.setProps({ collapsed: true })
    await nextTick()
    const brand = () => wrapper.find('div.leading-tight')
    expect(brand().exists()).toBe(false)
    vi.advanceTimersByTime(300)
    await nextTick()
    expect(brand().exists()).toBe(false)
  })
})

