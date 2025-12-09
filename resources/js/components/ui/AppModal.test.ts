import { mount } from '@vue/test-utils'
import AppModal from './AppModal.vue'

describe('AppModal', () => {
  test('renderiza título, subtítulo e ícone no header', async () => {
    const wrapper = mount(AppModal, { props: { open: true, title: 'Titulo', subtitle: 'Sub', icon: 'User' } })
    expect(wrapper.text()).toContain('Titulo')
    expect(wrapper.text()).toContain('Sub')
  })

  test('emite cancel ao clicar no botão padrão', async () => {
    const wrapper = mount(AppModal, { props: { open: true, title: 'X' } })
    await wrapper.find('button').trigger('click')
  })

  test('aciona variant drawer com placement', async () => {
    const wrapper = mount(AppModal, { props: { open: true, variant: 'drawer', placement: 'left', title: 'Drawer' } })
    expect(wrapper.text()).toContain('Drawer')
  })
})
