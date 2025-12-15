import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import StatCard from '../StatCard.vue'

describe('StatCard class forwarding', () => {
  it('repassa class para Card interno', () => {
    const w = mount(StatCard, {
      props: { title: 'Teste', value: 1 },
      attrs: { class: 'col-span-6' },
      global: { stubs: { Card: { template: '<div data-testid=\"card\" :class=\"$attrs.class\"><slot /></div>' }, Icon: { template: '<i></i>' } } }
    })
    const el = w.find('[data-testid=\"card\"]')
    expect(el.exists()).toBe(true)
    expect(el.attributes('class') || '').toContain('col-span-6')
  })
})

