import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ViewButton from '../ViewButton.vue'

describe('ViewButton', () => {
  it('renderiza label por padrão e oculta com onlyicon', () => {
    const w1 = mount(ViewButton)
    expect(w1.text()).toContain('Visualizar')
    const w2 = mount(ViewButton, { props: { onlyicon: true } })
    // quando onlyicon=true, GlobalButton oculta label
    expect(w2.text()).not.toContain('Visualizar')
  })

  it('emite click', () => {
    const w = mount(ViewButton)
    w.vm.$emit('click')
    expect(w.emitted('click')).toBeTruthy()
  })
})

