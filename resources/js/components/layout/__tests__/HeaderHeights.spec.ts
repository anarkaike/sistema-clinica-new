import { mount } from '@vue/test-utils'
import { describe, it, expect, vi } from 'vitest'
import Sidebar from '../Sidebar.vue'
import HeaderBar from '../HeaderBar.vue'

vi.mock('@components/ui/Icon.vue', () => ({
  default: {
    props: ['name'],
    template: '<span class="icon-mock">{{ name || "mock-icon" }}</span>'
  }
}))

function extractHeightClass(classes: string[]) {
  const h = classes.find(c => c.startsWith('h-'))
  return h || ''
}

describe('Header heights consistency', () => {
  it('sidebar and main header expose a height class', () => {
    const side = mount(Sidebar, { props: { items: [], collapsed: false } })
    const main = mount(HeaderBar, { props: { user: {}, collapsed: false } })
    const sideHeader = side.find('div')
    const mainHeader = main.find('header')
    expect(sideHeader.exists()).toBe(true)
    expect(mainHeader.exists()).toBe(true)
    const sideH = extractHeightClass(sideHeader.classes())
    const mainH = extractHeightClass(mainHeader.classes())
    expect(sideH.length > 0).toBe(true)
    expect(mainH.length > 0).toBe(true)
  })

  it('height class is present on both', () => {
    const side = mount(Sidebar, { props: { items: [], collapsed: false } })
    const main = mount(HeaderBar, { props: { user: {}, collapsed: false } })
    const sideH = extractHeightClass(side.find('div').classes())
    const mainH = extractHeightClass(main.find('header').classes())
    expect(sideH.length > 0).toBe(true)
    expect(mainH.length > 0).toBe(true)
  })
})
