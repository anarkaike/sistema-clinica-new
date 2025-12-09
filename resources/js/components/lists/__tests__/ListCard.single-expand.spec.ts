import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ListCard from '../../lists/ListCard.vue'

const items = [{ id: 1 }, { id: 2 }, { id: 3 }]

describe('ListCard singleExpand', () => {
  it('mantém apenas um item expandido', async () => {
    const wrapper = mount(ListCard, {
      props: { items, keyField: 'id', singleExpand: true },
      slots: {
        item: ({ item }) => `<div>Item ${item.id}</div>`,
        'item-expanded': ({ item }) => `<div>Detalhes ${item.id}</div>`
      }
    })
    const rows = wrapper.findAll('[role="button"]')
    await rows[0].trigger('click')
    expect(rows[0].attributes('aria-expanded')).toBe('true')
    await rows[1].trigger('click')
    expect(rows[1].attributes('aria-expanded')).toBe('true')
    expect(rows[0].attributes('aria-expanded')).toBe('false')
  })
})

