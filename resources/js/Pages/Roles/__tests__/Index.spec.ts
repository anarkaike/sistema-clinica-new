import { mount } from '@vue/test-utils'
import IndexPage from '../Index.vue'

describe('Roles Index Page', () => {
  it('renderiza header e botão Novo Perfil', () => {
    const wrapper = mount(IndexPage, {
      global: {
        stubs: {
          AppShell: { template: '<div><slot /></div>' },
          Card: { template: '<div><slot /></div>' },
          PaginationBar: { template: '<div></div>' },
          GlobalButton: true,
          CreateUpdateButton: { template: '<button class="create">Novo Perfil</button>' },
        },
      },
    })
    expect(wrapper.text()).toContain('Perfis')
    expect(wrapper.find('.create').exists()).toBe(true)
  })
})

