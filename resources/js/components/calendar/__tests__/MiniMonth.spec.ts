import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import MiniMonth from '../MiniMonth.vue'

describe('MiniMonth', () => {
  it('renderiza dias sem fundo por padrão', () => {
    const wrapper = mount(MiniMonth, { props: { value: new Date('2025-11-24T00:00:00Z') } })
    const buttons = wrapper.findAll('button')
    const dayCell = buttons.find(b => /\btext-\[12px\]/.test(b.attributes('class') || ''))
    expect(dayCell).toBeTruthy()
    if (dayCell) {
      expect(dayCell.classes()).not.toContain('bg-neutral-100')
    }
  })

  it('mostra badge de contagem quando counts é fornecido', () => {
    const counts = { '2025-11-24': 3 }
    const wrapper = mount(MiniMonth, { props: { value: new Date('2025-11-24T00:00:00Z'), counts } })
    const badge = wrapper.find('span[class*="bg-blue-600"]')
    expect(badge.exists()).toBe(true)
    expect(badge.text()).toBe('3')
  })
})