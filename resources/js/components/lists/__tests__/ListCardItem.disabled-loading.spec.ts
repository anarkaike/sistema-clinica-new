import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ListCardItem from '../../lists/ListCardItem.vue'

describe('ListCardItem disabled e loading', () => {
  it('não alterna quando disabled', async () => {
    const w = mount(ListCardItem, { props: { disabled: true } })
    const row = w.find('[role="button"]')
    await row.trigger('click')
    expect(row.attributes('aria-expanded')).toBe('false')
  })

  it('exibe skeleton e não alterna quando loading', async () => {
    const w = mount(ListCardItem, { props: { expanded: true, loading: true } })
    const skeleton = w.find('.animate-pulse')
    expect(skeleton.exists()).toBe(true)
    const row = w.find('[role="button"]')
    await row.trigger('click')
    // continua expandido por causa do loading bloquear toggle
    expect(row.attributes('aria-expanded')).toBe('true')
  })
})

