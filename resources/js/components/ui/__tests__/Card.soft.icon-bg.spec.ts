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

describe('Card soft header icon background (light)', () => {
  test('is more transparent in light mode', async () => {
    document.documentElement.classList.remove('dark')
    const wrapper = mount(Card, {
      props: { title: 'Teste', headerIcon: 'Heart', appearance: 'soft', variant: 'sky' }
    })
    const iconWrap = getHeaderIconWrap(wrapper)
    expect(iconWrap).toBeTruthy()
    const style = iconWrap!.attributes('style')
    expect(style).toContain('linear-gradient')
    expect(style).toContain(', 0.04)')
    expect(style).toContain('rgba(255, 255, 255, 0)')
  })
})

describe('Card soft header icon background (dark)', () => {
  test('keeps original opacity in dark mode', async () => {
    document.documentElement.classList.add('dark')
    const wrapper = mount(Card, {
      props: { title: 'Teste', headerIcon: 'Heart', appearance: 'soft', variant: 'sky' }
    })
    await Promise.resolve()
    await wrapper.vm.$nextTick()
    const iconWrap = getHeaderIconWrap(wrapper)
    expect(iconWrap).toBeTruthy()
    const style = iconWrap!.attributes('style')
    expect(style).toContain('linear-gradient')
    expect(style).toContain(', 0.22)')
    expect(style).toContain('rgba(255, 255, 255, 0.1)')
    document.documentElement.classList.remove('dark')
  })
})
