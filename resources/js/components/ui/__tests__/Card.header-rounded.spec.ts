import { mount } from '@vue/test-utils'
import Card from '../../ui/Card.vue'

describe('Card header rounded corners', () => {
  it('aplica rounded-t-[10px] no header', () => {
    const wrapper = mount(Card, {
      props: { title: 'Teste', subtitle: 'Sub', actions: true },
      slots: { default: '<div />' }
    })
    const header = wrapper.findAll('div')[1].element as HTMLElement
    expect(header.className).toContain('rounded-t-[10px]')
  })
})

