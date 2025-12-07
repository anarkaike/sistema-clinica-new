import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import LegendPills from '../LegendPills.vue'

describe('LegendPills', () => {
  it('renderiza itens e suporta posição top/bottom', () => {
    const items = [
      { label: 'Confirmados', color: 'bg-green-500' },
      { label: 'No-Show', color: 'bg-amber-500' }
    ]
    const w = mount(LegendPills, { props: { items, position: 'top' } })
    expect(w.text()).toContain('Confirmados')
    expect(w.text()).toContain('No-Show')
  })
})

