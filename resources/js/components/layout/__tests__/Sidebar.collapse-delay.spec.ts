import { mount } from '@vue/test-utils'
import { describe, it, expect, vi } from 'vitest'
import Sidebar from '../Sidebar.vue'

describe('Sidebar delay de emissão ao colapsar', () => {
  it('emite update:collapsed somente após 300ms', async () => {
    vi.useFakeTimers()
    const wrapper = mount(Sidebar, { props: { items: [], collapsed: false } })
    await wrapper.find('button').trigger('click')
    expect(wrapper.emitted()['update:collapsed']).toBeUndefined()
    vi.advanceTimersByTime(300)
    expect(wrapper.emitted()['update:collapsed'][0]).toEqual([true])
    vi.useRealTimers()
  })
})

