import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import Sidebar from '../Sidebar.vue'

describe('Sidebar desktop sem animação na retração', () => {
  it('permanece md:sticky e não usa md:fixed durante retração', async () => {
    vi.useFakeTimers()
    const wrapper = mount(Sidebar, { props: { items: [], collapsed: false } })
    await wrapper.setProps({ collapsed: true })
    await nextTick()
    const aside = wrapper.find('aside')
    expect(aside.classes().some(c => c.includes('md:fixed'))).toBe(false)
    vi.advanceTimersByTime(300)
    await nextTick()
    expect(aside.classes().some(c => c.includes('md:sticky'))).toBe(true)
  })
})
