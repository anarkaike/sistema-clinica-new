import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import NotificationBell from '../NotificationBell.vue'

describe('NotificationBell', () => {
  it('ícone tem classe dark:text-white', () => {
    const w = mount(NotificationBell, { props: { count: 0 } })
    const icon = w.find('svg')
    expect(icon.exists()).toBe(true)
    const cls = icon.attributes('class') || ''
    expect(cls).toContain('dark:text-white')
  })
})
