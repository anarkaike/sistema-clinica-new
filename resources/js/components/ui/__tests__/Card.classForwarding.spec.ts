import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Card from '../Card.vue'

const TestComp = {
  components: { Card },
  template: '<Card class="!col-span-3" title="Teste" />'
}

describe('Card class forwarding', () => {
  it('aplica classes recebidas no elemento raiz', () => {
    const w = mount(TestComp, {
      global: {
        stubs: {
          GlobalButton: { template: '<button></button>' },
          Icon: { template: '<i></i>' }
        }
      }
    })
    const header = w.find('[data-testid="card-header"]')
    expect(header.exists()).toBe(true)
    const rootEl = header.element.parentElement as HTMLElement
    expect(rootEl).toBeTruthy()
    expect(String(rootEl.className)).toContain('!col-span-3')
  })
})
