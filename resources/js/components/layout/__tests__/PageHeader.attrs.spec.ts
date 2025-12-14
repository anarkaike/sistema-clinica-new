import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import PageHeader from '../PageHeader.vue'

describe('PageHeader attrs', () => {
  it('aplica classes passadas via attrs', () => {
    const wrapper = mount(PageHeader, { props: { title: 'Dashboard', subtitle: 'Visão geral' }, attrs: { class: 'sticky top-0 z-10' } })
    const root = wrapper.find('div')
    expect(root.classes()).toContain('sticky')
    expect(root.classes()).toContain('top-0')
    expect(root.classes()).toContain('z-10')
  })
})
