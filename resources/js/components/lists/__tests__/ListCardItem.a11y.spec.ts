import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ListCardItem from '../../lists/ListCardItem.vue'

describe('ListCardItem acessibilidade e teclado', () => {
  it('expõe role, tabindex e aria-expanded', () => {
    const wrapper = mount(ListCardItem)
    const row = wrapper.find('[role="button"]')
    expect(row.exists()).toBe(true)
    expect(row.attributes('tabindex')).toBe('0')
    expect(row.attributes('aria-expanded')).toBe('false')
  })

  it('alterna expandido via Enter e Space', async () => {
    const wrapper = mount(ListCardItem)
    const row = wrapper.find('[role="button"]')
    await row.trigger('keydown', { key: 'Enter' })
    expect(row.attributes('aria-expanded')).toBe('true')
    await row.trigger('keydown', { key: ' ' })
    expect(row.attributes('aria-expanded')).toBe('false')
  })
})

