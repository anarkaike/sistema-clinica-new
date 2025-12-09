import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import Sidebar from '../Sidebar.vue'

describe('Sidebar tooltip em itens quando colapsado', () => {
  it('renderiza a-tooltip com title do item no colapsado', () => {
    const items = [ { key: 'agenda', label: 'Agenda', icon: 'Calendar', href: '/agenda' } ]
    const wrapper = mount(Sidebar, { props: { items, collapsed: true } })
    const tooltip = wrapper.findComponent({ name: 'ATooltip' })
    expect(tooltip.exists()).toBe(true)
    expect(tooltip.props('placement')).toBe('right')
  })
})
