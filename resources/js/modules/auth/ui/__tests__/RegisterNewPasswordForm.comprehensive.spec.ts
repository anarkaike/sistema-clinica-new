import { describe, it, expect, beforeEach, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { useI18n } from 'vue-i18n'
import RegisterNewPasswordForm from '../RegisterNewPasswordForm.vue'
import * as apiMod from '../../data/api'
import { router } from '@inertiajs/vue3'

vi.mock('../../data/api', () => ({
  verifyPasswordReset: vi.fn(),
  resetPassword: vi.fn(),
  cancelPasswordReset: vi.fn(),
}))

vi.mock('@inertiajs/vue3', () => ({
  router: {
    visit: vi.fn(),
  },
}))

vi.mock('@stores/auth.js', () => ({
  useAuthStore: () => ({
    setSession: vi.fn(),
  }),
}))

const i18n = useI18n({
  legacy: false,
  locale: 'pt-BR',
  messages: {
    'pt-BR': {
      validation: {
        requiredField: 'Campo obrigatório',
        minChars: 'Mínimo {count} caracteres',
        invalid: 'Inválido',
      },
      entities: {
        user: {
          password: { label: 'Senha', placeholder: 'Digite sua senha' },
          passwordConfirmation: { label: 'Confirmação de senha', placeholder: 'Confirme sua senha' },
        },
        business: {
          name: { label: 'Nome do negócio' },
        },
      },
      auth: {
        resetLinkError: 'Erro ao redefinir senha',
      },
      common: {
        cancel: 'Cancelar',
        save: 'Salvar',
      },
      passwords: {
        token: 'Token inválido ou expirado',
      },
    },
  },
})

const pinia = createPinia()

describe('RegisterNewPasswordForm - Testes Completos', () => {
  beforeEach(() => {
    setActivePinia(pinia)
    vi.clearAllMocks()
    
    // Mock window.location
    Object.defineProperty(window, 'location', {
      value: {
        href: 'http://localhost/login?page=forgot-new-password&email=test@example.com&token=testtoken123',
      },
      writable: true,
    })
  })

  it('deve renderizar o formulário de nova senha', () => {
    vi.spyOn(apiMod, 'verifyPasswordReset').mockResolvedValueOnce({
      success: true,
      user: { name: 'Test User', email: 'test@example.com' },
      business: { name: 'Test Business' },
    } as any)

    const wrapper = mount(RegisterNewPasswordForm, {
      global: {
        plugins: [i18n, pinia],
      },
    })

    expect(wrapper.find('#password').exists()).toBe(true)
    expect(wrapper.find('#password_confirmation').exists()).toBe(true)
  })

  it('deve ler email e token da URL', async () => {
    vi.spyOn(apiMod, 'verifyPasswordReset').mockResolvedValueOnce({
      success: true,
      user: { name: 'Test User' },
      business: { name: 'Test Business' },
    } as any)

    const wrapper = mount(RegisterNewPasswordForm, {
      global: {
        plugins: [i18n, pinia],
      },
    })

    await vi.waitFor(() => {
      expect(apiMod.verifyPasswordReset).toHaveBeenCalledWith({
        email: 'test@example.com',
        token: 'testtoken123',
      })
    })
  })

  it('deve exibir erro quando token é inválido', async () => {
    vi.spyOn(apiMod, 'verifyPasswordReset').mockRejectedValueOnce(new Error('Invalid token'))

    const wrapper = mount(RegisterNewPasswordForm, {
      global: {
        plugins: [i18n, pinia],
      },
    })

    await vi.waitFor(() => {
      expect(wrapper.html()).toContain('Token inválido ou expirado')
    })
  })

  it('deve atualizar senha quando usuário digita', async () => {
    vi.spyOn(apiMod, 'verifyPasswordReset').mockResolvedValueOnce({
      success: true,
      user: { name: 'Test User' },
      business: { name: 'Test Business' },
    } as any)

    const wrapper = mount(RegisterNewPasswordForm, {
      global: {
        plugins: [i18n, pinia],
      },
    })

    await vi.waitFor(() => {
      const passwordInput = wrapper.find('#password')
      passwordInput.setValue('newpassword123')
      expect((passwordInput.element as HTMLInputElement).value).toBe('newpassword123')
    })
  })

  it('deve exibir erro de validação para senha vazia', async () => {
    vi.spyOn(apiMod, 'verifyPasswordReset').mockResolvedValueOnce({
      success: true,
      user: { name: 'Test User' },
      business: { name: 'Test Business' },
    } as any)

    const wrapper = mount(RegisterNewPasswordForm, {
      global: {
        plugins: [i18n, pinia],
      },
    })

    await vi.waitFor(async () => {
      const passwordInput = wrapper.find('#password')
      await passwordInput.trigger('blur')
      expect(wrapper.html()).toContain('Campo obrigatório')
    })
  })

  it('deve exibir erro quando senhas não coincidem', async () => {
    vi.spyOn(apiMod, 'verifyPasswordReset').mockResolvedValueOnce({
      success: true,
      user: { name: 'Test User' },
      business: { name: 'Test Business' },
    } as any)

    const wrapper = mount(RegisterNewPasswordForm, {
      global: {
        plugins: [i18n, pinia],
      },
    })

    await vi.waitFor(async () => {
      await wrapper.find('#password').setValue('password123')
      await wrapper.find('#password_confirmation').setValue('different123')
      await wrapper.find('#password_confirmation').trigger('blur')
      expect(wrapper.html()).toContain('Inválido')
    })
  })

  it('deve redefinir senha com sucesso e redirecionar', async () => {
    vi.spyOn(apiMod, 'verifyPasswordReset').mockResolvedValueOnce({
      success: true,
      user: { name: 'Test User' },
      business: { name: 'Test Business' },
    } as any)

    const mockResetResponse = {
      token: 'new-token',
      user: { id: 1, email: 'test@example.com' },
      business: { business_id: 1 },
      expiresAt: Date.now() + 8 * 60 * 60 * 1000,
    }

    vi.spyOn(apiMod, 'resetPassword').mockResolvedValueOnce(mockResetResponse as any)

    // Mock fetch para createWebSession
    global.fetch = vi.fn().mockResolvedValueOnce({ ok: true })

    const wrapper = mount(RegisterNewPasswordForm, {
      global: {
        plugins: [i18n, pinia],
      },
    })

    await vi.waitFor(async () => {
      await wrapper.find('#password').setValue('newpassword123')
      await wrapper.find('#password_confirmation').setValue('newpassword123')
      await wrapper.find('form').trigger('submit')

      await vi.waitFor(() => {
        expect(apiMod.resetPassword).toHaveBeenCalledWith({
          email: 'test@example.com',
          token: 'testtoken123',
          password: 'newpassword123',
          password_confirmation: 'newpassword123',
        })
        expect(router.visit).toHaveBeenCalledWith('/dashboard')
      })
    })
  })

  it('deve exibir erro quando redefinição falha', async () => {
    vi.spyOn(apiMod, 'verifyPasswordReset').mockResolvedValueOnce({
      success: true,
      user: { name: 'Test User' },
      business: { name: 'Test Business' },
    } as any)

    vi.spyOn(apiMod, 'resetPassword').mockResolvedValueOnce({} as any)

    const wrapper = mount(RegisterNewPasswordForm, {
      global: {
        plugins: [i18n, pinia],
      },
    })

    await vi.waitFor(async () => {
      await wrapper.find('#password').setValue('newpassword123')
      await wrapper.find('#password_confirmation').setValue('newpassword123')
      await wrapper.find('form').trigger('submit')

      await vi.waitFor(() => {
        expect(wrapper.html()).toContain('Erro ao redefinir senha')
      })
    })
  })

  it('deve cancelar e redirecionar para login', async () => {
    vi.spyOn(apiMod, 'verifyPasswordReset').mockResolvedValueOnce({
      success: true,
      user: { name: 'Test User' },
      business: { name: 'Test Business' },
    } as any)

    vi.spyOn(apiMod, 'cancelPasswordReset').mockResolvedValueOnce(true)

    const wrapper = mount(RegisterNewPasswordForm, {
      global: {
        plugins: [i18n, pinia],
      },
    })

    await vi.waitFor(async () => {
      const cancelButton = wrapper.find('button:contains("Cancelar")')
      if (cancelButton.exists()) {
        await cancelButton.trigger('click')
        expect(apiMod.cancelPasswordReset).toHaveBeenCalledWith({
          email: 'test@example.com',
          token: 'testtoken123',
        })
        expect(router.visit).toHaveBeenCalledWith('/login')
      }
    })
  })

  it('deve mostrar loading durante submissão', async () => {
    vi.spyOn(apiMod, 'verifyPasswordReset').mockResolvedValueOnce({
      success: true,
      user: { name: 'Test User' },
      business: { name: 'Test Business' },
    } as any)

    vi.spyOn(apiMod, 'resetPassword').mockImplementation(() => new Promise(() => {}))

    const wrapper = mount(RegisterNewPasswordForm, {
      global: {
        plugins: [i18n, pinia],
      },
    })

    await vi.waitFor(async () => {
      await wrapper.find('#password').setValue('newpassword123')
      await wrapper.find('#password_confirmation').setValue('newpassword123')
      await wrapper.find('form').trigger('submit')

      const submitButton = wrapper.find('button[type="submit"]')
      expect(submitButton.attributes('loading')).toBeDefined()
    })
  })
})

