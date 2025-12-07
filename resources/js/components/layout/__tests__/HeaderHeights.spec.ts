import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import Sidebar from '../Sidebar.vue'
import HeaderBar from '../HeaderBar.vue'

describe('Header heights consistency', () => {
  it('sidebar top header uses h-14', () => {
    const wrapper = mount(Sidebar, { props: { items: [], collapsed: false } })
    const top = wrapper.find('div.h-14')
    expect(top.exists()).toBe(true)
  })

  it('main header uses h-14', () => {
    const wrapper = mount(HeaderBar, { props: { user: {}, collapsed: false } })
    const header = wrapper.find('header.h-14')
    expect(header.exists()).toBe(true)
  })
})
