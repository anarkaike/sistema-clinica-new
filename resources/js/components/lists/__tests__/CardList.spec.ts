import { mount } from '@vue/test-utils'
import { h } from 'vue'
import { describe, it, expect } from 'vitest'
import CardList from '../ListCard.vue'

describe('CardList', () => {
  const items = [ { id: 1, name: 'A' }, { id: 2, name: 'B' } ]

  it('renderiza itens e slots', async () => {
    const wrapper = mount(CardList, {
      props: { items, keyField: 'id', expandedMap: {} },
      slots: {
        item: ({ item }: any) => h('div', { 'data-test': 'item' }, item.name),
        'item-actions': () => h('button', { 'data-test': 'action' }, 'Ação'),
        'item-expanded': ({ item }: any) => h('div', { 'data-test': 'expanded' }, `EXP ${item.name}`)
      }
    })

    const rows = wrapper.findAll('[data-test="item"]')
    expect(rows.length).toBe(2)
    expect(wrapper.findAll('[data-test="action"]').length).toBe(2)
    expect(wrapper.find('[data-test="expanded"]').exists()).toBe(false)

    // interação de expansão coberta indiretamente pelo ListCardItem; aqui validamos apenas slots e renderização
  })
})
