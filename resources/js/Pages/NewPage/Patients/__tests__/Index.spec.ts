import { mount } from '@vue/test-utils'
import PatientsPage from '../PatientsPage.vue'
import { createI18n } from 'vue-i18n'
import { describe, it, expect } from 'vitest'

const i18n = createI18n({
  locale: 'pt_BR',
  messages: {
    pt_BR: {
      patients: {
        title: 'Pacientes',
        subtitle: 'Gerenciamento de pacientes',
        searchPlaceholder: 'Buscar pacientes',
        createTitle: 'Novo paciente'
      }
    }
  }
})

describe('Patients Index Page', () => {
  it('deve montar sem erros', () => {
    const wrapper = mount(PatientsPage)
    expect(wrapper.exists()).toBe(true)
  })

  it('renderiza header e botão de sincronização', () => {
    const wrapper = mount(PatientsPage, {
      global: {
        plugins: [i18n],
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
