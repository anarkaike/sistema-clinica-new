import { mount } from '@vue/test-utils'
import Sidebar from '../Sidebar.vue'

describe('Sidebar layout', () => {
  it('mantém header e footer fixos e body com scroll', () => {
    const wrapper = mount(Sidebar, { props: { items: [], collapsed: false } })
    const aside = wrapper.find('aside')
    expect(aside.classes()).toContain('flex')
    expect(aside.classes()).toContain('flex-col')
    const header = wrapper.find('div.h-14')
    expect(header.exists()).toBe(true)
    const body = wrapper.find('div.flex-1')
    expect(body.classes()).toContain('overflow-y-auto')
    const footer = wrapper.find('div.h-12')
    expect(footer.exists()).toBe(true)
  })
})

