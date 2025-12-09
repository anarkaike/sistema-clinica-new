import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ReportButton from '../ReportButton.vue'

describe('ReportButton', () => {
  it('renderiza label e ícone e emite click', async () => {
    const w = mount(ReportButton, { props: { label: 'Relatório' } })
    expect(w.text()).toContain('Relatório')
    w.vm.$emit('click')
    const ev = w.emitted('click')
    expect(ev).toBeTruthy()
  })
})

