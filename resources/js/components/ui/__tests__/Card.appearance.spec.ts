import { mount } from '@vue/test-utils'
import Card from '../../ui/Card.vue'

describe('Card appearance styles', () => {
  it('solid: classes corretas no wrapper e header', () => {
    const wrapper = mount(Card, {
      props: { title: 'T', variant: 'blue', appearance: 'solid' },
      slots: { default: '<div />' }
    })
    const rootEl = wrapper.findAll('div')[0].element as HTMLElement
    const headerEl = wrapper.findAll('div')[1].element as HTMLElement
    expect(rootEl.className).toContain('bg-gradient-to-br')
    expect(rootEl.className).toContain('border')
    expect(headerEl.className).toContain('border-b')
  })

  it('soft: classes corretas no wrapper e header', () => {
    const wrapper = mount(Card, {
      props: { title: 'T', variant: 'blue', appearance: 'soft' },
      slots: { default: '<div />' }
    })
    const rootEl = wrapper.findAll('div')[0].element as HTMLElement
    const headerEl = wrapper.findAll('div')[1].element as HTMLElement
    expect(rootEl.className).toContain('bg-gradient-to-br')
    expect(rootEl.className).toContain('border')
    expect(headerEl.className).toContain('border-b')
  })

  it('outline: wrapper transparente com borda e header com border-b', () => {
    const wrapper = mount(Card, {
      props: { title: 'T', variant: 'blue', appearance: 'outline' },
      slots: { default: '<div />' }
    })
    const rootEl = wrapper.findAll('div')[0].element as HTMLElement
    const headerEl = wrapper.findAll('div')[1].element as HTMLElement
    expect(rootEl.className).toContain('bg-transparent')
    expect(rootEl.className).toContain('border')
    expect(headerEl.className).toContain('border-b')
  })

  it('ghost: wrapper transparente com borda cinza clara e header com border-b', () => {
    const wrapper = mount(Card, {
      props: { title: 'T', variant: 'blue', appearance: 'ghost' },
      slots: { default: '<div />' }
    })
    const rootEl = wrapper.findAll('div')[0].element as HTMLElement
    const headerEl = wrapper.findAll('div')[1].element as HTMLElement
    expect(rootEl.className).toContain('bg-transparent')
    expect(rootEl.className).toContain('border')
    expect(headerEl.className).toContain('border-b')
  })
})
