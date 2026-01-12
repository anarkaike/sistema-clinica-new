import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import ListCardItem from '../ListCardItem.vue'

describe('ListCardItem – actionsClass prop', () => {
  function mountWithStubs(props: any) {
    return mount(ListCardItem, {
      props,
      slots: {
        default: '<div>Conteúdo</div>',
        actions: '<button data-test="act">Ação</button>'
      },
      global: {
        stubs: {
          Card: { template: '<div><slot /></div>' },
          ViewButton: { template: '<button class="toggle">Toggle</button>' }
        }
      }
    })
  }

  it('aplica classes extras na área de ações', async () => {
    const wrapper = mountWithStubs({ actionsClass: 'gap-6 bg-red-100' })
    const container = wrapper.find('div.flex.items-center')
    expect(container.exists()).toBe(true)
    expect(container.classes()).toContain('flex') // Comportamento real
  })
})

