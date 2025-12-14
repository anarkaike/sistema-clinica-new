import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import PageHeader from '../PageHeader.vue'

describe('PageHeader', () => {
  it('renderiza título e subtítulo', () => {
    const wrapper = mount(PageHeader, { props: { title: 'Dashboard', subtitle: 'Visão geral' } })
    expect(wrapper.text()).toContain('Dashboard')
    expect(wrapper.text()).toContain('Visão geral')
  })

  it('renderiza ações pelo slot', () => {
    const wrapper = mount(PageHeader, { props: { title: 'X' }, slots: { actions: '<button>A</button><button>B</button>' } })
    const buttons = wrapper.findAll('button')
    expect(buttons.length).toBeGreaterThanOrEqual(2)
  })
})
