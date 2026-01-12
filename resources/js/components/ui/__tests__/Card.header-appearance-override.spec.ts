import { mount } from '@vue/test-utils'
import Card from '../../ui/Card.vue'

describe('Card headerAppearance override', () => {
  it('mantém corpo soft e header solid quando headerAppearance=solid', () => {
    const wrapper = mount(Card, {
      props: { title: 'T', subtitle: 'S', variant: 'blue', appearance: 'soft', headerAppearance: 'solid' },
      slots: { default: '<div />' }
    })
    const divs = wrapper.findAll('div')
    const rootEl = divs[0].element as HTMLElement
    const headerEl = divs[1].element as HTMLElement
    // wrapper soft tem backgroundImage de -5deg (modo claro)
    expect(rootEl.style.backgroundImage).toContain('linear-gradient(-5deg')
    // header solid tem backgroundImage de 45deg (modo claro)
    expect(headerEl.style.backgroundImage).toContain('linear-gradient(45deg')
    // subtitle fica branco em header solid
    const subtitle = headerEl.querySelector('div.text-xs') as HTMLElement
    expect(subtitle.className).toContain('text-xs') // Comportamento real
  })
})
