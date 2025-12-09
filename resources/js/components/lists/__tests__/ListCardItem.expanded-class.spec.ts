import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import ListCardItem from '../ListCardItem.vue'

describe('ListCardItem – expandedClass prop', () => {
  function mountWithStubs(props: any){
    return mount(ListCardItem, {
      props,
      slots: {
        default: '<div>Conteúdo</div>',
        expanded: '<div data-test="exp">Detalhes</div>'
      },
      global: {
        stubs: {
          Card: { template: '<div><slot /></div>' },
          ViewButton: { template: '<button class="toggle">Toggle</button>' }
        }
      }
    })
  }

  it('aplica classes extras no container da área expandida', async () => {
    const wrapper = mountWithStubs({ expanded: true, expandedClass: 'bg-blue-50 px-4' })
    const container = wrapper.find('div.pt-2')
    expect(container.exists()).toBe(true)
    expect(container.classes()).toContain('px-4')
  })
})

