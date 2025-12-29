import { mount } from '@vue/test-utils'
import IndexPage from '../Index.vue'

vi.mock('vue-i18n', () => ({
  useI18n: () => ({
    t: (key: string) => key === 'roles.title' ? 'Perfis' : key
  })
}))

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
          EntityIndexPage: { template: '<div><h1>{{ title }}</h1><slot name="header-actions" /><slot /></div>', props: ['title'] },
          ListRoles: true,
        },
      },
    })
    expect(wrapper.text()).toContain('Perfis')
    expect(wrapper.find('.create').exists()).toBe(true)
  })
})

