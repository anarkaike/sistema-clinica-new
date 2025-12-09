import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { mount } from '@vue/test-utils'
import ListCardItem from '../../lists/ListCardItem.vue'

function hasTransformScale(style: CSSStyleDeclaration, value: number){
  return (style.transform || '').includes(`scale(${value})`)
}

describe('ListCardItem props de aparência e efeitos', () => {
  it('aplica transform scale configurável quando expandido', () => {
    const wrapper = mount(ListCardItem, { props: { expanded: true, expandedScale: 1.01 } })
    const cardRoot = wrapper.find('[class*="rounded-[10px]"]')
    expect(hasTransformScale((cardRoot.element as HTMLElement).style, 1.01)).toBe(true)
  })

  let originalClass = ''
  beforeEach(() => { originalClass = document.documentElement.className })
  afterEach(() => { document.documentElement.className = originalClass })

  it('usa border escura no modo dark quando expandido', () => {
    document.documentElement.classList.add('dark')
    const wrapper = mount(ListCardItem, { props: { expanded: true } })
    const cardRoot = wrapper.find('[class*="rounded-[10px]"]')
    expect((cardRoot.element as HTMLElement).style.borderColor.toLowerCase()).toBe('rgb(63, 63, 70)')
  })
})

