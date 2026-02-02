import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { createI18n } from 'vue-i18n'
import UserListExpanded from '../UserListExpanded.vue'

describe('UserListExpanded', () => {
  const i18n = createI18n({
    legacy: false,
    locale: 'pt-BR',
    messages: {
      'pt-BR': {
        'users.details.title': 'Detalhes do Usuário',
        'common.created_at': 'Criado em',
        'users.fields.role': 'Perfil',
        'users.fields.phone': 'Telefone',
        'common.verified': 'Verificado'
      }
    }
  })

  const createWrapper = (props = {}) => {
    return mount(UserListExpanded, {
      global: {
        plugins: [i18n]
      },
      props: {
        user: {
          id: 1,
          name: 'João Silva',
          email: 'joao@exemplo.com',
          role: 'Admin',
          phone: '(11) 99999-9999',
          email_verified_at: '2023-01-01T12:00:00Z',
          created_at: '2023-01-01T12:00:00Z',
          ...props.user
        }
      }
    })
  }

  it('renderiza o título da seção', () => {
    const wrapper = createWrapper()
    expect(wrapper.text()).toContain('Detalhes do Usuário')
  })

  it('exibe o ID do usuário', () => {
    const wrapper = createWrapper({ user: { id: 42 } })
    expect(wrapper.text()).toContain('#42')
  })

  it('formata corretamente a data de criação', () => {
    const wrapper = createWrapper({
      user: {
        created_at: '2023-12-31T23:59:59Z'
      }
    })
    // O formato pode variar com locale, então testamos partes da data
    expect(wrapper.text()).toContain('31')
    expect(wrapper.text()).toContain('2023')
  })

  it('exibe o perfil do usuário', () => {
    const wrapper = createWrapper({ user: { role: 'Gerente' } })
    expect(wrapper.text()).toContain('Gerente')
  })

  it('exibe o email do usuário', () => {
    const wrapper = createWrapper({ user: { email: 'teste@exemplo.com' } })
    expect(wrapper.text()).toContain('teste@exemplo.com')
  })

  it('mostra ícone de verificação quando o email está verificado', () => {
    const wrapper = createWrapper({
      user: {
        email_verified_at: '2023-01-01T00:00:00Z'
      }
    })
    expect(wrapper.find('[title="Verificado"]').exists()).toBe(true)
  })

  it('não mostra ícone de verificação quando o email não está verificado', () => {
    const wrapper = createWrapper({
      user: {
        email_verified_at: null
      }
    })
    expect(wrapper.find('[title="Verificado"]').exists()).toBe(false)
  })

  it('exibe o telefone quando fornecido', () => {
    const wrapper = createWrapper({
      user: {
        phone: '(11) 98765-4321'
      }
    })
    expect(wrapper.text()).toContain('(11) 98765-4321')
  })

  it('não exibe a seção de telefone quando não fornecido', () => {
    const wrapper = createWrapper({
      user: {
        phone: null
      }
    })
    expect(wrapper.text()).not.toContain('Telefone')
  })
})
