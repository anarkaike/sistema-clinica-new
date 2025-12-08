import { mount } from '@vue/test-utils'
import Card from '../../ui/Card.vue'

describe('Card header icon feature', () => {
  it('renderiza ícone no header quando headerIcon é passado', () => {
    const wrapper = mount(Card, {
      props: { title: 'T', actions: true, headerIcon: 'Info', variant: 'blue', appearance: 'soft' },
      slots: { default: '<div />' }
    })
    const header = wrapper.findAll('div')[1]
    expect(header.exists()).toBe(true)
    const svg = header.find('svg')
    expect(svg.exists()).toBe(true)
    const wrapEl = svg.element.parentElement as HTMLElement
    expect(wrapEl.className).toContain('inset-y-0')
  })
})
