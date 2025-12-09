import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import ListCardItem from '../ListCardItem.vue'

describe('ListCardItem – stop bubble on actions/expanded', () => {
  function mountWithStubs(props: any){
    return mount(ListCardItem, {
      props,
      slots: {
        default: '<div>Conteúdo</div>',
        actions: '<button class="act">Ação</button>',
        expanded: '<button class="exp">Expanded Button</button>'
      },
      global: {
        stubs: {
          Card: { template: '<div><slot /></div>' },
          ViewButton: { template: '<button class="toggle" @click="$emit(\'click\')">Toggle</button>' }
        }
      }
    })
  }

  it('clicar em actions não alterna expandir; Toggle alterna', async () => {
    const wrapper = mountWithStubs({})
    const act = wrapper.find('button.act')
    await act.trigger('click')
    expect(wrapper.emitted('update:expanded')).toBeFalsy()
    const toggle = wrapper.find('button.toggle')
    await toggle.trigger('click')
    expect(wrapper.emitted('update:expanded')).toBeTruthy()
  })

  it('clicar dentro do expanded não alterna expandir', async () => {
    const wrapper = mountWithStubs({ expanded: true })
    const expBtn = wrapper.find('button.exp')
    await expBtn.trigger('click')
    const emits = wrapper.emitted('update:expanded') || []
    expect(emits.length).toBe(0)
  })
})

