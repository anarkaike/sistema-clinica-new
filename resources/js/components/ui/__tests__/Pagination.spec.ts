import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import Pagination from '../Pagination.vue'

describe('Pagination', () => {
  it('renderiza páginas com elipses', () => {
    const wrapper = mount(Pagination, { props: { page: 7, pages: 13 } })
    const buttons = wrapper.findAll('button')
    expect(buttons.length).toBeGreaterThan(5)
    const text = buttons.map(b => b.text())
    expect(text.join(' ')).toContain('…')
  })

  it('navega para próxima página', async () => {
    const wrapper = mount(Pagination, { props: { page: 1, pages: 3 } })
    await buttonsByLabel(wrapper, 'Próxima').trigger('click')
    expect(wrapper.emitted('update:page')?.[0]?.[0]).toBe(2)
  })
})

function buttonsByLabel(wrapper: any, label: string) {
  return wrapper.find(`button[aria-label="${label}"]`)
}