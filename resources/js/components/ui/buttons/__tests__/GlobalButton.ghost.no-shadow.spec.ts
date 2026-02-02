import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import GlobalButton from '../GlobalButton.vue'

function mountWithStubs(props: any) {
  return mount(GlobalButton, {
    props,
    global: {
      stubs: {
        Icon: { template: '<i />' },
        'a-button': { name: 'a-button', template: '<button v-bind="$attrs"><slot /><slot name="icon" /></button>' }
      }
    }
  })
}

describe('GlobalButton ghost appearance – sem sombra', () => {
  it('não aplica box-shadow no estado base', async () => {
    const w = mountWithStubs({ label: 'Test', color: 'blue', appearance: 'ghost' })
    await w.vm.$nextTick()
    const btn = w.find('button')
    expect((btn.element as HTMLButtonElement).style.boxShadow).toMatch(/^(none|)$/)
  })

  it('não aplica box-shadow no hover', async () => {
    const w = mountWithStubs({ label: 'Test', color: 'blue', appearance: 'ghost' })
    await w.vm.$nextTick()
    const btn = w.find('button')
    await btn.trigger('mouseenter')
    expect((btn.element as HTMLButtonElement).style.boxShadow).toMatch(/^(none|)$/)
  })
})
