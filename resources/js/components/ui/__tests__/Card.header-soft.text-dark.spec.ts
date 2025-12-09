import { mount } from '@vue/test-utils'
import Card from '../../ui/Card.vue'

describe('Card header soft text color', () => {
  it('usa texto escuro no header soft mesmo com corpo solid', () => {
    const wrapper = mount(Card, {
      props: { title: 'Título', subtitle: 'Sub', variant: 'blue', appearance: 'solid', headerAppearance: 'soft' },
      slots: { default: '<div />' }
    })
    const header = wrapper.find('[data-testid="card-header"]')
    const titleEl = header.find('div.text-sm')
    expect(titleEl.classes()).toContain('text-neutral-700')
  })
})
