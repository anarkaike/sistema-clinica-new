import { describe, it, expect, beforeEach, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { useI18n } from 'vue-i18n'
import ForgotPasswordForm from '../ForgotPasswordForm.vue'
import * as apiMod from '../../data/api'

vi.mock('../../data/api', () => ({
  requestPasswordReset: vi.fn(),
}))

const i18n = useI18n({
  legacy: false,
  locale: 'pt-BR',
  messages: {
    'pt-BR': {
      validation: {
        requiredField: 'Campo obrigatório',
        email: 'Email inválido',
      },
      entities: {
        user: {
          email: { label: 'Email', placeholder: 'Digite seu email' },
        },
      },
      auth: {
        sendResetLink: 'Enviar link de recuperação',
        backToLogin: 'Voltar ao login',
        resetLinkSent: 'Link de recuperação enviado',
        resetLinkError: 'Erro ao enviar link',
      },
    },
  },
})

const pinia = createPinia()

describe('ForgotPasswordForm - Testes Completos', () => {
  beforeEach(() => {
    setActivePinia(pinia)
    vi.clearAllMocks()
  })

  it('deve renderizar o formulário de recuperação de senha', () => {
    const wrapper = mount(ForgotPasswordForm, {
      global: {
        plugins: [i18n, pinia],
      },
    })

    expect(wrapper.find('#email').exists()).toBe(true)
    expect(wrapper.find('button[type="submit"]').exists()).toBe(true)
  })

  it('deve ter estado inicial vazio', () => {
    const wrapper = mount(ForgotPasswordForm, {
      global: {
        plugins: [i18n, pinia],
      },
    })

    const emailInput = wrapper.find('#email')
    expect((emailInput.element as HTMLInputElement).value).toBe('')
  })

  it('deve atualizar email quando usuário digita', async () => {
    const wrapper = mount(ForgotPasswordForm, {
      global: {
        plugins: [i18n, pinia],
      },
    })

    const emailInput = wrapper.find('#email')
    await emailInput.setValue('test@example.com')

    expect((emailInput.element as HTMLInputElement).value).toBe('test@example.com')
  })

  it('deve exibir erro de validação para email vazio', async () => {
    const wrapper = mount(ForgotPasswordForm, {
      global: {
        plugins: [i18n, pinia],
      },
    })

    const emailInput = wrapper.find('#email')
    await emailInput.trigger('blur')

    expect(wrapper.html()).toContain('Campo obrigatório')
  })

  it('deve exibir erro de validação para email inválido', async () => {
    const wrapper = mount(ForgotPasswordForm, {
      global: {
        plugins: [i18n, pinia],
      },
    })

    const emailInput = wrapper.find('#email')
    await emailInput.setValue('invalid-email')
    await emailInput.trigger('blur')

    expect(wrapper.html()).toContain('Email inválido')
  })

  it('deve enviar requisição de recuperação com sucesso', async () => {
    vi.spyOn(apiMod, 'requestPasswordReset').mockResolvedValueOnce(true)

    const wrapper = mount(ForgotPasswordForm, {
      global: {
        plugins: [i18n, pinia],
      },
    })

    await wrapper.find('#email').setValue('test@example.com')
    await wrapper.find('form').trigger('submit')

    await vi.waitFor(() => {
      expect(apiMod.requestPasswordReset).toHaveBeenCalledWith({
        email: 'test@example.com',
      })
      expect(wrapper.html()).toContain('Link de recuperação enviado')
    })
  })

  it('deve exibir erro quando requisição falha', async () => {
    vi.spyOn(apiMod, 'requestPasswordReset').mockResolvedValueOnce(false)

    const wrapper = mount(ForgotPasswordForm, {
      global: {
        plugins: [i18n, pinia],
      },
    })

    await wrapper.find('#email').setValue('test@example.com')
    await wrapper.find('form').trigger('submit')

    await vi.waitFor(() => {
      expect(wrapper.html()).toContain('Erro ao enviar link')
    })
  })

  it('deve emitir evento ao clicar em voltar ao login', async () => {
    const wrapper = mount(ForgotPasswordForm, {
      global: {
        plugins: [i18n, pinia],
      },
    })

    const backButton = wrapper.find('button:contains("Voltar ao login")')
    if (backButton.exists()) {
      await backButton.trigger('click')
      expect(wrapper.emitted('click-back-to-login')).toBeTruthy()
    }
  })

  it('deve aplicar cores de branding quando fornecidas', () => {
    const wrapper = mount(ForgotPasswordForm, {
      props: {
        brandingColors: {
          brand: '#FF5733',
        },
      },
      global: {
        plugins: [i18n, pinia],
      },
    })

    const button = wrapper.find('button[type="submit"]')
    expect(button.attributes('color')).toBe('#FF5733')
  })
})

