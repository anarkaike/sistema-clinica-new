import { mount } from '@vue/test-utils'
import Card from '../Card.vue'

describe('Card soft black text color', () => {
  test('does not force text-white in soft black (light mode)', () => {
    document.documentElement.classList.remove('dark')
    const wrapper = mount(Card, {
      props: { title: 'Black soft', appearance: 'soft', variant: 'black' }
    })
    const root = wrapper.find('div')
    const cls = root.attributes('class') || ''
    expect(cls).not.toContain('text-white')
  })
})

