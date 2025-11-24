import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import Sidebar from '../layout/Sidebar.vue'

describe('Sidebar', () => {
  it('toggle collapsed state', async () => {
    const wrapper = mount(Sidebar, { props: { items: [], collapsed: false } })
    await wrapper.find('button').trigger('click')
    expect(wrapper.emitted()['update:collapsed'][0]).toEqual([true])
  })
})
