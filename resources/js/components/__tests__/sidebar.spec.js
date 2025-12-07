import { mount } from '@vue/test-utils'
import { describe, it, expect, vi } from 'vitest'
import Sidebar from '../layout/Sidebar.vue'

describe('Sidebar', () => {
  it('toggle collapsed state', async () => {
    vi.useFakeTimers()
    const wrapper = mount(Sidebar, { props: { items: [], collapsed: false } })
    await wrapper.find('button').trigger('click')
    vi.advanceTimersByTime(300)
    expect(wrapper.emitted()['update:collapsed'][0]).toEqual([true])
  })
})
