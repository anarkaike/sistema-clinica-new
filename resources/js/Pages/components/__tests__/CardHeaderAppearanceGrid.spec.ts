import { mount } from '@vue/test-utils'
import Grid from '../CardsTab/CardHeaderAppearanceGrid.vue'

describe('CardHeaderAppearanceGrid', () => {
  it('renderiza 16 combinações para um variant', () => {
    const wrapper = mount(Grid, { props: { variant: 'blue' } })
    const grid = wrapper.find('[data-testid="grid-combos"]')
    const headers = grid.findAll('[data-testid="card-header"]')
    expect(headers.length).toBe(16)
  })

  it('aplica estilos diferentes em body soft / header solid', () => {
    const wrapper = mount(Grid, { props: { variant: 'blue' } })
    const target = wrapper.findAll('[data-testid="card-header"]').find(h => h.text().includes('body:soft header:solid'))!
    const headerEl = target.element as HTMLElement
    expect(headerEl.style.backgroundImage).toContain('linear-gradient(45deg')
    const rootEl = target.element.parentElement as HTMLElement
    expect(rootEl.style.backgroundImage).toContain('linear-gradient(-5deg')
  })
})
