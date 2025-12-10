import { mount } from '@vue/test-utils'
import IndexPage from '../Index.vue'

describe('Patients Index Page', () => {
  it('renderiza header e botão de sincronização', () => {
    const wrapper = mount(IndexPage, {
      global: {
        stubs: {
          AppShell: { template: '<div><slot /></div>' },
          Card: { template: '<div><slot /></div>' },
          PaginationBar: { template: '<div></div>' },
          GlobalButton: { template: '<button>Sincronizar</button>' },
        },
      },
    })
    expect(wrapper.text()).toContain('Pacientes')
    expect(wrapper.text()).toContain('Sincronizar')
  })
})

