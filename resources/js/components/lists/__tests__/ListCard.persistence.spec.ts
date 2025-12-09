import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import ListCard from '../../lists/ListCard.vue'

const items = [{ id: 1 }, { id: 2 }]

describe('ListCard persistência de expandido', () => {
  beforeEach(() => { localStorage.clear() })

  it('restaura expandido do storage quando persistAuto/persistId', async () => {
    const pid = 'spec:list'
    const w1 = mount(ListCard, {
      props: { items, keyField: 'id', persistId: pid, persistAuto: false },
      slots: { item: ({ item }) => `<div>Item ${item.id}</div>`, 'item-expanded': ({ item }) => `<div>Detalhes ${item.id}</div>` }
    })
    const rows1 = w1.findAll('[role="button"]')
    await rows1[1].trigger('click')
    expect(rows1[1].attributes('aria-expanded')).toBe('true')

    const w2 = mount(ListCard, {
      props: { items, keyField: 'id', persistId: pid, persistAuto: false },
      slots: { item: ({ item }) => `<div>Item ${item.id}</div>`, 'item-expanded': ({ item }) => `<div>Detalhes ${item.id}</div>` }
    })
    const rows2 = w2.findAll('[role="button"]')
    expect(rows2[1].attributes('aria-expanded')).toBe('true')
  })
})

