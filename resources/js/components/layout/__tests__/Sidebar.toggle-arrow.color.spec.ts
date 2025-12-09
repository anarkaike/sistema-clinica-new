import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import Sidebar from '../Sidebar.vue'

describe('Sidebar toggle arrow color', () => {
  it('usa dark:text-white no ícone', async () => {
    const w = mount(Sidebar, { props: { items: [], collapsed: false } })
    const icon = w.find('svg')
    expect(icon.exists()).toBe(true)
    const cls = icon.attributes('class') || ''
    expect(cls).toContain('dark:text-white')
  })
})

