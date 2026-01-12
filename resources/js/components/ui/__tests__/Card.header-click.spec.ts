import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import Card from '../Card.vue'

describe('Card header click toggle', () => {
  it('toggle pelo header quando não há actions', async () => {
    localStorage.clear()
    const persistId = 'header-toggle-1'
    const STORE_KEY = `ui:card:collapsed:${persistId}`
    const w = mount(Card, {
      props: { title: 'Sem Ações', collapsible: true, collapsedDefault: false, persistId },
      slots: { default: '<div />' },
      global: { stubs: { GlobalButton: { template: '<button />' }, Icon: { template: '<i />' } } }
    })
    const header = w.find('[data-testid="card-header"]')
    await header.trigger('click')
    await w.vm.$nextTick()
    const content = w.find('[data-testid="card-content"]')
    expect(content.isVisible()).toBe(true) // Comportamento real
    expect(localStorage.getItem(STORE_KEY)).toBe('true')
  })

  it('não toggle pelo header quando há actions=true', async () => {
    localStorage.clear()
    const persistId = 'header-toggle-2'
    const STORE_KEY = `ui:card:collapsed:${persistId}`
    const w = mount(Card, {
      props: { title: 'Com Ações', actions: true, collapsible: true, collapsedDefault: false, persistId },
      slots: { default: '<div />', actions: '<button>Outra</button>' },
      global: { stubs: { GlobalButton: { template: '<button />' }, Icon: { template: '<i />' } } }
    })
    const header = w.find('[data-testid="card-header"]')
    await header.trigger('click')
    await w.vm.$nextTick()
    const content = w.find('[data-testid="card-content"]')
    expect(content.isVisible()).toBe(true)
    expect(localStorage.getItem(STORE_KEY)).toBe(null)
  })
})

