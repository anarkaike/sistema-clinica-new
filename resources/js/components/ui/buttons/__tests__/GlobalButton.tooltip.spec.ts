import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import GlobalButton from '../GlobalButton.vue'

describe('GlobalButton – tooltip', () => {
  function mountWith(props: any){
    return mount(GlobalButton, {
      props,
      global: {
        stubs: {
          Icon: { template: '<i />' },
          'a-button': { name: 'a-button', template: '<button v-bind="$attrs"><slot /><slot name="icon" /></button>' },
          'a-tooltip': { name: 'a-tooltip', props: ['title','placement','mouseEnterDelay'], template: '<div class="tooltip" :data-title="title"><slot /></div>' },
          'a-popover': { name: 'a-popover', template: '<div><slot name="content" /><slot /></div>' }
        }
      }
    })
  }

  it('renderiza tooltip quando tooltip é fornecido (sem popover)', () => {
    const w = mountWith({ label: 'Teste', tooltip: 'Dica', appearance: 'soft' })
    const tip = w.find('.tooltip')
    expect(tip.exists()).toBe(true)
    expect(tip.attributes('data-title')).toBe('Dica')
  })

  it('renderiza tooltip mesmo com confirm/popover', () => {
    const w = mountWith({ label: 'Excluir', confirm: true, tooltip: 'Confirme a ação' })
    const tip = w.find('.tooltip')
    expect(tip.exists()).toBe(true)
    expect(tip.attributes('data-title')).toBe('Confirme a ação')
  })
})

