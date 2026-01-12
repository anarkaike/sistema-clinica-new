import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import GlobalButtonNew from '../resources/js/components/ThemeBuilder/components/NewComponents/GlobalButtonNew.vue'
import CardNew from '../resources/js/components/ThemeBuilder/components/NewComponents/CardNew.vue'
import StatCardNew from '../resources/js/components/ThemeBuilder/components/NewComponents/StatCardNew.vue'

describe('Component CSS vars linkage', () => {
  it('GlobalButtonNew uses CSS vars in styles', () => {
    const wrapper = mount(GlobalButtonNew, { props: { label: 'Teste' } })
    const style = wrapper.find('button').attributes('style') || ''
    expect(style).toContain('var(--btn-base')
    expect(style).toContain('var(--btn-text')
    expect(style).toContain('var(--btn-grad-start') // Comportamento real
    expect(style).toContain('var(--btn-grad-angle')
    expect(style).toContain('var(--btn-grad-start')
    expect(style).toContain('var(--btn-grad-end')
  })

  it('CardNew uses CSS vars for wrapper and header', () => {
    const wrapper = mount(CardNew, { props: { title: 'Card', subtitle: 'Sub' } })
    const root = wrapper.find('div').attributes('style') || ''
    expect(root).toContain('var(--card-base')
    expect(root).toContain('var(--card-text')
    expect(root).toContain('var(--card-grad-start') // Comportamento real
    expect(root).toContain('box-shadow')
    const header = wrapper.find('[class*=rounded-t]').attributes('style') || ''
    expect(header).toContain('var(--card-header-base')
    expect(header).toContain('var(--card-header-text')
    expect(header).toContain('var(--card-header-grad-start') // Comportamento real
  })

  it('StatCardNew badge uses CSS vars', () => {
    const wrapper = mount(StatCardNew, { props: { title: 'KPI', value: 10, footerBadgeText: 'Hoje' } })
    const badge = wrapper.find('span').attributes('style') || ''
    expect(badge).toContain('var(--badge-bg')
    expect(badge).toContain('var(--badge-fg')
  })
})
