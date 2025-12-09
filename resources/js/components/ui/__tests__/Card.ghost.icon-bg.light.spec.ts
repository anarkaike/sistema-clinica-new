import { mount } from '@vue/test-utils'
import Card from '../Card.vue'

function getHeaderIconWrap(wrapper){
  const header = wrapper.find('[data-testid="card-header"]')
  const divs = header.findAll('div')
  return divs.find(d => {
    const style = d.attributes('style') || ''
    return style.includes('linear-gradient') && style.includes('background-image')
  })
}

describe('Card ghost header icon background (light)', () => {
  test('is more transparent in light mode', async () => {
    document.documentElement.classList.remove('dark')
    const wrapper = mount(Card, {
      props: { title: 'Teste', headerIcon: 'Info', appearance: 'ghost', variant: 'blue' }
    })
    const iconWrap = getHeaderIconWrap(wrapper)
    expect(iconWrap).toBeTruthy()
    const style = iconWrap!.attributes('style')
    expect(style).toContain(', 0.04)')
  })
})
