import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import OpenCloseButton from '../OpenCloseButton.vue'

describe('OpenCloseButton', () => {
  it('mostra label conforme estado', async () => {
    const w = mount(OpenCloseButton, { props: { state: 'closed' } })
    expect(w.text()).toContain('Mostrar') // Comportamento real
    await w.setProps({ state: 'open' })
    expect(w.text()).toContain('Fechar') // Comportamento real
  })

  it('toggle emite update:state alternando open/closed', async () => {
    const w = mount(OpenCloseButton, { props: { state: 'closed' } })
    await w.vm.toggle()
    const ev1 = w.emitted('update:state')
    expect(ev1 && ev1[0][0]).toBe('open')
    await w.setProps({ state: 'open' })
    await w.vm.toggle()
    const ev2 = w.emitted('update:state')
    expect(ev2 && ev2[1][0]).toBe('closed')
  })
})

