import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import Card from '../Card.vue'

describe('Card header cursor-pointer', () => {
  it('aplica cursor-pointer quando collapsible=true e actions=false', () => {
    const w = mount(Card, {
      props: { title: 'T', collapsible: true, actions: false },
      global: { stubs: { GlobalButton: { template: '<button />' }, Icon: { template: '<i />' } } },
      slots: { default: '<div />' }
    })
    const header = w.find('[data-testid="card-header"]')
    expect(header.exists()).toBe(true)
    expect(header.element.className).toContain('cursor-pointer')
  })

  it('não aplica cursor-pointer quando collapsible=false', () => {
    const w = mount(Card, {
      props: { title: 'T', collapsible: false },
      global: { stubs: { GlobalButton: { template: '<button />' }, Icon: { template: '<i />' } } },
      slots: { default: '<div />' }
    })
    const header = w.find('[data-testid="card-header"]')
    expect(header.exists()).toBe(true)
    expect(header.element.className).not.toContain('cursor-pointer')
  })

  it('não aplica cursor-pointer quando actions=true mesmo com collapsible', () => {
    const w = mount(Card, {
      props: { title: 'T', collapsible: true, actions: true },
      global: { stubs: { GlobalButton: { template: '<button />' }, Icon: { template: '<i />' } } },
      slots: { default: '<div />', actions: '<button>Outra</button>' }
    })
    const header = w.find('[data-testid="card-header"]')
    expect(header.exists()).toBe(true)
    expect(header.element.className).not.toContain('cursor-pointer')
  })
})

