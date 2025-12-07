import { mount } from '@vue/test-utils'
import { describe, it, expect, vi } from 'vitest'
import Sidebar from '../Sidebar.vue'

describe('Sidebar transform durante colapso no mobile', () => {
  it('mantém translate-x-0 e transform: translateX(0%) ao colapsar', async () => {
    vi.useFakeTimers()
    const wrapper = mount(Sidebar, { props: { items: [], collapsed: false } })
    await wrapper.find('button').trigger('click')
    const aside = wrapper.find('aside')
    expect(aside.classes()).toContain('translate-x-0')
    const style = aside.attributes('style') || ''
    expect(style.includes('translateX(0%)')).toBe(true)
    vi.useRealTimers()
  })
})

