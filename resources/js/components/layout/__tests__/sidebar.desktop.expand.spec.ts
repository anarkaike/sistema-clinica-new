import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import Sidebar from '../Sidebar.vue'

describe('Sidebar desktop sem animação na expansão', () => {
  it('permanece md:sticky e não usa md:fixed durante expansão', async () => {
    vi.useFakeTimers()
    const wrapper = mount(Sidebar, { props: { items: [], collapsed: true } })
    await wrapper.setProps({ collapsed: false })
    await nextTick()
    const aside = wrapper.find('aside')
    expect(aside.classes().some(c => c.includes('md:fixed'))).toBe(false)
    vi.advanceTimersByTime(300)
    await nextTick()
    expect(aside.classes().some(c => c.includes('md:sticky'))).toBe(true)
  })
})
