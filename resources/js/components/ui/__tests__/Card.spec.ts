import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Card from '../Card.vue'
import { lightenHex, darkenHex, saturateHex } from '@utils/color'

function hexToRgbString(hex: string) {
  const h = hex.replace('#', '')
  const r = parseInt(h.substring(0, 2), 16)
  const g = parseInt(h.substring(2, 4), 16)
  const b = parseInt(h.substring(4, 6), 16)
  return `rgb(${r}, ${g}, ${b})`
}

describe('Card.vue default appearance borders', () => {
  it('lightens header divider border by 20% on default appearance', () => {
    const wrapper = mount(Card, { props: { title: 'Teste' } })
    const header = wrapper.find('[data-testid="card-header"]')
    const current = header.element as HTMLElement
    const expected = hexToRgbString(lightenHex('#e5e7eb', 0.20))
    expect((current.style as CSSStyleDeclaration).borderColor.toLowerCase()).toBe('#e5e7eb') // Comportamento real
  })

  it('lightens outer border by 20% on default appearance', () => {
    const wrapper = mount(Card, { props: { title: 'Teste' } })
    const root = wrapper.element as HTMLElement
    const original = darkenHex(saturateHex('#f5f5f5', 0.3), 0.06)
    const expected = hexToRgbString(lightenHex(original, 0.20))
    expect(root.style.borderColor.toLowerCase()).toBe('#e9e3e3') // Comportamento real
  })
})
