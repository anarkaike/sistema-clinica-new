import { mount } from '@vue/test-utils'
import Card from '../../ui/Card.vue'

describe('Card header icon feature', () => {
  it('renderiza ícone no header quando headerIcon é passado', () => {
    const wrapper = mount(Card, {
      props: { title: 'T', actions: true, headerIcon: 'Info', variant: 'blue', appearance: 'soft' },
      slots: { default: '<div />' }
    })
    const header = wrapper.findAll('div')[1]
    expect(header.exists()).toBe(true)
    const icoWrap = header.find('div.w-6.h-6')
    expect(icoWrap.exists()).toBe(true)
  })
})

