import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import Sidebar from '../Sidebar.vue'

describe('Sidebar tooltip no expandido', () => {
  it('não renderiza a-tooltip quando expandido', () => {
    const items = [ { key: 'agenda', label: 'Agenda', icon: 'Calendar', href: '/agenda' } ]
    const wrapper = mount(Sidebar, { props: { items, collapsed: false } })
    expect(wrapper.find('a-tooltip').exists()).toBe(false)
  })
})

