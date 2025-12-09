import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import ListCardItem from '../ListCardItem.vue'

describe('ListCardItem – layout de actions', () => {
  it('usa max 25%, wrap e alinhamento à direita', () => {
    const wrapper = mount(ListCardItem, {
      props: { expanded: false },
      slots: {
        default: '<div>Conteúdo</div>',
        actions: '<button>A</button><button>B</button><button>C</button><button>D</button><button>E</button>'
      },
      global: {
        stubs: {
          Card: { template: '<div><slot /></div>' },
          ViewButton: { template: '<button class="toggle">Toggle</button>' }
        }
      }
    })
    const container = wrapper.find('div.flex.items-center')
    expect(container.exists()).toBe(true)
    const classes = container.classes()
    expect(classes).toContain('basis-1/4')
    expect(classes).toContain('max-w-[25%]')
    expect(classes).toContain('flex-wrap')
    expect(classes).toContain('justify-end')
    expect(classes).toContain('gap-x-1')
    expect(classes).toContain('gap-y-0')
  })
})
