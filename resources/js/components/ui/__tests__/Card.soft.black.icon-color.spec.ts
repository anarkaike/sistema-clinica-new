import { mount } from '@vue/test-utils'
import Card from '../Card.vue'

describe('Card soft black header icon color (light)', () => {
  test('icon color is pure black', async () => {
    document.documentElement.classList.remove('dark')
    const wrapper = mount(Card, {
      props: { title: 'Teste', headerIcon: 'Info', appearance: 'soft', variant: 'black' }
    })
    const icon = wrapper.find('svg')
    const style = icon.attributes('style') || ''
    const normalized = style.replace(/\s+/g,'').toLowerCase()
    expect(normalized.includes('color:#000000') || normalized.includes('color:rgb(0,0,0)')).toBe(true)
  })
})
