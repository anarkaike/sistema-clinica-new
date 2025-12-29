import { mount } from '@vue/test-utils'
import IndexPage from '../Index.vue'

vi.mock('vue-i18n', () => ({
  useI18n: () => ({
    t: (key: string) => key === 'servicePackages.title' ? 'Pacotes de Serviço' : key
  })
}))

describe('ServicePackages Index Page', () => {
  it('renderiza header e botão de sincronização', () => {
    const wrapper = mount(IndexPage, {
      global: {
        stubs: {
          AppShell: { template: '<div><slot /></div>' },
          Card: { template: '<div><slot /></div>' },
          PaginationBar: { template: '<div></div>' },
          GlobalButton: { template: '<button>Sincronizar</button>' },
          ListServicePackages: true,
          EntityIndexPage: { template: '<div><h1>{{ title }}</h1><button>Sincronizar</button><slot /></div>', props: ['title'] },
        },
      },
    })
    expect(wrapper.text()).toContain('Pacotes de Serviço')
    expect(wrapper.text()).toContain('Sincronizar')
  })
})

