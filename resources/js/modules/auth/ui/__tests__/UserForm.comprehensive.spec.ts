import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import UserForm from '../UserForm.vue'
import { i18n } from '@/i18n'
import { setActivePinia } from 'pinia'
import { pinia } from '@/stores'
import { useAuthStore } from '@/stores/auth'
import * as apiMod from '../../data/api'
import { router } from '@inertiajs/vue3'

vi.mock('@inertiajs/vue3', () => ({
  usePage: () => ({ props: { errors: {} } }),
  router: {
    visit: vi.fn(),
  },
}))

vi.mock('../../data/api', () => ({
  registerUser: vi.fn(),
}))

describe('UserForm - Comprehensive Tests', () => {
  beforeEach(() => {
    setActivePinia(pinia)
    vi.clearAllMocks()
  })

  it('deve renderizar todos os campos do formulário', () => {
    const wrapper = mount(UserForm, {
      global: { plugins: [i18n] },
      props: {
        branding: { slug: 'test-business' },
      },
    })

    expect(wrapper.find('[data-cy="user_name"]').exists()).toBe(true)
    expect(wrapper.find('[data-cy="user_email"]').exists()).toBe(true)
    expect(wrapper.find('[data-cy="password"]').exists()).toBe(true)
    expect(wrapper.find('[data-cy="password_confirmation"]').exists()).toBe(true)
  })

  it('deve validar campo nome obrigatório', async () => {
    const wrapper = mount(UserForm, {
      global: { plugins: [i18n] },
      props: {
        branding: { slug: 'test-business' },
      },
    })

    const form = wrapper.find('form')
    await form.trigger('submit')

    // Deve ter erro de validação
    expect(wrapper.vm.$el.querySelector('.ant-form-item-explain-error')).toBeTruthy()
  })

  it('deve validar formato de email', async () => {
    const wrapper = mount(UserForm, {
      global: { plugins: [i18n] },
      props: {
        branding: { slug: 'test-business' },
      },
    })

    const emailInput = wrapper.find('input[type="email"]')
    await emailInput.setValue('invalid-email')
    await emailInput.trigger('blur')

    // Deve ter erro de validação de email
    expect(wrapper.vm.$el.querySelector('.ant-form-item-explain-error')).toBeTruthy()
  })

  it('deve validar senha mínima de 8 caracteres', async () => {
    const wrapper = mount(UserForm, {
      global: { plugins: [i18n] },
      props: {
        branding: { slug: 'test-business' },
      },
    })

    const passwordInput = wrapper.find('input[type="password"]')
    await passwordInput.setValue('short')
    await passwordInput.trigger('blur')

    // Deve ter erro de validação
    expect(wrapper.vm.$el.querySelector('.ant-form-item-explain-error')).toBeTruthy()
  })

  it('deve validar confirmação de senha', async () => {
    const wrapper = mount(UserForm, {
      global: { plugins: [i18n] },
      props: {
        branding: { slug: 'test-business' },
      },
    })

    const passwordInputs = wrapper.findAll('input[type="password"]')
    await passwordInputs[0].setValue('password123')
    await passwordInputs[1].setValue('password456')
    await passwordInputs[1].trigger('blur')

    // Deve ter erro de validação
    expect(wrapper.vm.$el.querySelector('.ant-form-item-explain-error')).toBeTruthy()
  })

  it('deve chamar registerUser ao submeter formulário válido', async () => {
    const mockRegisterUser = vi.spyOn(apiMod, 'registerUser').mockResolvedValueOnce({
      token: 'test-token',
      user: { id: 1, email: 'test@test.com' },
      expires_at: '2024-12-31T23:59:59Z',
    } as any)

    const wrapper = mount(UserForm, {
      global: { plugins: [i18n] },
      props: {
        branding: { slug: 'test-business' },
      },
    })

    // Preencher formulário
    const nameInput = wrapper.find('input[type="text"]')
    const emailInput = wrapper.find('input[type="email"]')
    const passwordInputs = wrapper.findAll('input[type="password"]')

    await nameInput.setValue('Test User')
    await emailInput.setValue('test@test.com')
    await passwordInputs[0].setValue('password123')
    await passwordInputs[1].setValue('password123')

    // Submeter
    const form = wrapper.find('form')
    await form.trigger('submit')

    // Verificar que registerUser foi chamado
    expect(mockRegisterUser).toHaveBeenCalledWith(
      expect.objectContaining({
        name: 'Test User',
        email: 'test@test.com',
        password: 'password123',
        password_confirmation: 'password123',
        business_slug: 'test-business',
      })
    )
  })

  it('deve definir business_slug do branding ao submeter', async () => {
    const mockRegisterUser = vi.spyOn(apiMod, 'registerUser').mockResolvedValueOnce({
      token: 'test-token',
    } as any)

    const wrapper = mount(UserForm, {
      global: { plugins: [i18n] },
      props: {
        branding: { slug: 'my-business-slug' },
      },
    })

    // Preencher e submeter
    const nameInput = wrapper.find('input[type="text"]')
    const emailInput = wrapper.find('input[type="email"]')
    const passwordInputs = wrapper.findAll('input[type="password"]')

    await nameInput.setValue('Test User')
    await emailInput.setValue('test@test.com')
    await passwordInputs[0].setValue('password123')
    await passwordInputs[1].setValue('password123')

    await wrapper.find('form').trigger('submit')

    expect(mockRegisterUser).toHaveBeenCalledWith(
      expect.objectContaining({
        business_slug: 'my-business-slug',
      })
    )
  })

  it('deve exibir estado de loading durante submissão', async () => {
    let resolvePromise: (value: any) => void
    const promise = new Promise((resolve) => {
      resolvePromise = resolve
    })

    vi.spyOn(apiMod, 'registerUser').mockReturnValueOnce(promise as any)

    const wrapper = mount(UserForm, {
      global: { plugins: [i18n] },
      props: {
        branding: { slug: 'test-business' },
      },
    })

    // Preencher e submeter
    const nameInput = wrapper.find('input[type="text"]')
    const emailInput = wrapper.find('input[type="email"]')
    const passwordInputs = wrapper.findAll('input[type="password"]')

    await nameInput.setValue('Test User')
    await emailInput.setValue('test@test.com')
    await passwordInputs[0].setValue('password123')
    await passwordInputs[1].setValue('password123')

    const form = wrapper.find('form')
    await form.trigger('submit')

    // Verificar loading
    expect(wrapper.vm.isLoading).toBe(true)

    // Resolver promise
    resolvePromise!({ token: 'test-token' })
    await wrapper.vm.$nextTick()

    expect(wrapper.vm.isLoading).toBe(false)
  })

  it('deve exibir mensagem de erro do servidor', async () => {
    vi.spyOn(apiMod, 'registerUser').mockRejectedValueOnce({
      response: {
        data: {
          message: 'Email já cadastrado',
        },
      },
    })

    const wrapper = mount(UserForm, {
      global: { plugins: [i18n] },
      props: {
        branding: { slug: 'test-business' },
      },
    })

    // Preencher e submeter
    const nameInput = wrapper.find('input[type="text"]')
    const emailInput = wrapper.find('input[type="email"]')
    const passwordInputs = wrapper.findAll('input[type="password"]')

    await nameInput.setValue('Test User')
    await emailInput.setValue('test@test.com')
    await passwordInputs[0].setValue('password123')
    await passwordInputs[1].setValue('password123')

    await wrapper.find('form').trigger('submit')
    await wrapper.vm.$nextTick()

    expect(wrapper.vm.serverMessage).toBe('Email já cadastrado')
    expect(wrapper.text()).toContain('Email já cadastrado')
  })

  it('deve redirecionar para dashboard após registro bem-sucedido', async () => {
    const mockVisit = vi.fn()
    vi.mocked(router.visit).mockImplementation(mockVisit)

    vi.spyOn(apiMod, 'registerUser').mockResolvedValueOnce({
      token: 'test-token',
      user: { id: 1 },
    } as any)

    // Mock createWebSession (fetch)
    global.fetch = vi.fn().mockResolvedValueOnce({ ok: true })

    const wrapper = mount(UserForm, {
      global: { plugins: [i18n] },
      props: {
        branding: { slug: 'test-business' },
      },
    })

    // Preencher e submeter
    const nameInput = wrapper.find('input[type="text"]')
    const emailInput = wrapper.find('input[type="email"]')
    const passwordInputs = wrapper.findAll('input[type="password"]')

    await nameInput.setValue('Test User')
    await emailInput.setValue('test@test.com')
    await passwordInputs[0].setValue('password123')
    await passwordInputs[1].setValue('password123')

    await wrapper.find('form').trigger('submit')
    await wrapper.vm.$nextTick()

    // Aguardar promises
    await new Promise((resolve) => setTimeout(resolve, 100))

    // Verificar redirecionamento
    expect(mockVisit).toHaveBeenCalledWith('/dashboard')
  })

  it('deve atualizar store de autenticação após registro bem-sucedido', async () => {
    vi.spyOn(apiMod, 'registerUser').mockResolvedValueOnce({
      token: 'test-token',
      user: { id: 1, email: 'test@test.com' },
      business: { business_id: 1 },
    } as any)

    global.fetch = vi.fn().mockResolvedValueOnce({ ok: true })

    const wrapper = mount(UserForm, {
      global: { plugins: [i18n] },
      props: {
        branding: { slug: 'test-business' },
      },
    })

    const store = useAuthStore(pinia)

    // Preencher e submeter
    const nameInput = wrapper.find('input[type="text"]')
    const emailInput = wrapper.find('input[type="email"]')
    const passwordInputs = wrapper.findAll('input[type="password"]')

    await nameInput.setValue('Test User')
    await emailInput.setValue('test@test.com')
    await passwordInputs[0].setValue('password123')
    await passwordInputs[1].setValue('password123')

    await wrapper.find('form').trigger('submit')
    await wrapper.vm.$nextTick()
    await new Promise((resolve) => setTimeout(resolve, 100))

    // Verificar que store foi atualizado
    expect(store.isAuthenticated).toBe(true)
  })

  it('deve emitir evento click-back-to-login ao clicar no botão', async () => {
    const wrapper = mount(UserForm, {
      global: { plugins: [i18n] },
      props: {
        branding: { slug: 'test-business' },
      },
    })

    const backButton = wrapper.find('[data-cy="back-to-login"]')
    if (backButton.exists()) {
      await backButton.trigger('click')
      expect(wrapper.emitted('click-back-to-login')).toBeTruthy()
    }
  })

  it('deve aplicar estilos customizados do branding', () => {
    const wrapper = mount(UserForm, {
      global: { plugins: [i18n] },
      props: {
        branding: { slug: 'test-business' },
        brandingColors: {
          brand: '#FF5733',
          primary: '#33FF57',
        },
      },
    })

    // Verificar que computed properties retornam valores corretos
    expect(wrapper.vm.registerButtonColor).toBe('#FF5733')
    expect(wrapper.vm.registerButtonStyle).toEqual({
      backgroundColor: '#FF5733',
      borderColor: '#FF5733',
      color: 'white',
    })
  })
})

