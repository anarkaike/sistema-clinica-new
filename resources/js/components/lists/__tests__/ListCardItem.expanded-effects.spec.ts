import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ListCardItem from '../../lists/ListCardItem.vue'

function hexToRgbString(hex: string){
  const h = hex.replace('#','')
  const r = parseInt(h.substring(0,2),16)
  const g = parseInt(h.substring(2,4),16)
  const b = parseInt(h.substring(4,6),16)
  return `rgb(${r}, ${g}, ${b})`
}

describe('ListCardItem expanded visual effects', () => {
  it('aplica sombra leve e scale quando expandido', () => {
    const wrapper = mount(ListCardItem, { props: { expanded: true } })
    const cardRoot = wrapper.find('[class*="rounded-[10px]"]')
    expect(cardRoot.classes()).toContain('shadow-[0_0_8px_rgba(0,0,0,0.12)]')
    expect(cardRoot.classes()).toContain('scale-[1.003]')
    expect(cardRoot.classes()).toContain('transition-transform')
  })

  it('escurece a borda quando expandido (modo claro)', () => {
    const wrapper = mount(ListCardItem, { props: { expanded: true } })
    const cardRoot = wrapper.find('[class*="rounded-[10px]"]')
    const expected = hexToRgbString('#cbd5e1')
    expect((cardRoot.element as HTMLElement).style.borderColor.toLowerCase()).toBe(expected.toLowerCase())
  })
})

