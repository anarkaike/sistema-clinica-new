import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import ListCardItem from '../ListCardItem.vue'

function mountWith(props: any){
  return mount(ListCardItem, {
    props,
    slots: {
      default: '<div>Conteúdo</div>'
    },
    global: {
      stubs: {
        Card: { template: '<div><slot /></div>' },
        ViewButton: { template: '<button class="toggle">Toggle</button>' },
        'a-tooltip': { name: 'a-tooltip', props: ['title'], template: '<div class="tooltip" :data-title="title"><slot /></div>' }
      }
    }
  })
}

describe('ListCardItem – tooltip no ViewButton', () => {
  it('mostra título de expandir quando fechado', async () => {
    const w = mountWith({ expanded: false })
    const tip = w.find('.tooltip')
    expect(tip.exists()).toBe(true)
    expect(tip.attributes('data-title')).toBe('Expandir detalhes')
  })

  it('mostra título de recolher quando aberto', async () => {
    const w = mountWith({ expanded: true })
    const tip = w.find('.tooltip')
    expect(tip.exists()).toBe(true)
    expect(tip.attributes('data-title')).toBe('Recolher detalhes')
  })
})

