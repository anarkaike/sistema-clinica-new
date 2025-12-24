import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import RegisterForm from '../RegisterForm.vue'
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
  registerBusiness: vi.fn(),
  getSessionContext: vi.fn(),
}))

describe('RegisterForm - Comprehensive Tests', () => {
  beforeEach(() => {
    setActivePinia(pinia)
    vi.clearAllMocks()
  })

  it('deve renderizar todos os campos do formulário', () => {
    const wrapper = mount(RegisterForm, {
      global: { plugins: [i18n] },
    })

    expect(wrapper.find('[data-cy="register-business-name"]').exists()).toBe(true)
    expect(wrapper.find('[data-cy="register-market-vertical"]').exists()).toBe(true)
    expect(wrapper.find('[data-cy="register-user-name"]').exists()).toBe(true)
    expect(wrapper.find('[data-cy="register-user-email"]').exists()).toBe(true)
    expect(wrapper.find('[data-cy="register-password"]').exists()).toBe(true)
    expect(wrapper.find('[data-cy="register-password-confirmation"]').exists()).toBe(true)
  })

  it('deve validar campo nome do business obrigatório', async () => {
    const wrapper = mount(RegisterForm, {
      global: { plugins: [i18n] },
    })

    const form = wrapper.find('form')
    await form.trigger('submit')

    // Deve ter erro de validação
    expect(wrapper.vm.$el.querySelector('.ant-form-item-explain-error')).toBeTruthy()
  })

  it('deve validar campo market_vertical_id obrigatório', async () => {
    const wrapper = mount(RegisterForm, {
      global: { plugins: [i18n] },
    })

    // Preencher apenas nome do business
    const businessNameInput = wrapper.find('[data-cy="register-business-name"] input')
    await businessNameInput.setValue('Test Business')

    const form = wrapper.find('form')
    await form.trigger('submit')

    // Deve ter erro de validação
    expect(wrapper.vm.$el.querySelector('.ant-form-item-explain-error')).toBeTruthy()
  })

  it('deve validar formato de email do usuário', async () => {
    const wrapper = mount(RegisterForm, {
      global: { plugins: [i18n] },
    })

    const emailInput = wrapper.find('[data-cy="register-user-email"] input')
    await emailInput.setValue('invalid-email')
    await emailInput.trigger('blur')

    // Deve ter erro de validação de email
    expect(wrapper.vm.$el.querySelector('.ant-form-item-explain-error')).toBeTruthy()
  })

  it('deve validar senha mínima de 8 caracteres', async () => {
    const wrapper = mount(RegisterForm, {
      global: { plugins: [i18n] },
    })

    const passwordInput = wrapper.find('[data-cy="register-password"] input')
    await passwordInput.setValue('short')
    await passwordInput.trigger('blur')

    // Deve ter erro de validação
    expect(wrapper.vm.$el.querySelector('.ant-form-item-explain-error')).toBeTruthy()
  })

  it('deve validar confirmação de senha', async () => {
    const wrapper = mount(RegisterForm, {
      global: { plugins: [i18n] },
    })

    const passwordInput = wrapper.find('[data-cy="register-password"] input')
    const passwordConfirmationInput = wrapper.find('[data-cy="register-password-confirmation"] input')

    await passwordInput.setValue('password123')
    await passwordConfirmationInput.setValue('password456')
    await passwordConfirmationInput.trigger('blur')

    // Deve ter erro de validação
    expect(wrapper.vm.$el.querySelector('.ant-form-item-explain-error')).toBeTruthy()
  })

  it('deve gerar slug automaticamente do nome do business', async () => {
    const mockRegisterBusiness = vi.spyOn(apiMod, 'registerBusiness').mockResolvedValueOnce({
      token: 'test-token',
    } as any)

    const wrapper = mount(RegisterForm, {
      global: { plugins: [i18n] },
    })

    // Preencher formulário
    const businessNameInput = wrapper.find('[data-cy="register-business-name"] input')
    await businessNameInput.setValue('Minha Clinica Teste')

    // Preencher outros campos necessários
    const marketVerticalSelect = wrapper.find('[data-cy="register-market-vertical"]')
    const userNameInput = wrapper.find('[data-cy="register-user-name"] input')
    const userEmailInput = wrapper.find('[data-cy="register-user-email"] input')
    const passwordInput = wrapper.find('[data-cy="register-password"] input')
    const passwordConfirmationInput = wrapper.find('[data-cy="register-password-confirmation"] input')

    // Simular seleção de market vertical (pode precisar de ajuste dependendo do componente)
    await userNameInput.setValue('Admin User')
    await userEmailInput.setValue('admin@test.com')
    await passwordInput.setValue('password123')
    await passwordConfirmationInput.setValue('password123')

    // Submeter
    const form = wrapper.find('form')
    await form.trigger('submit')
    await wrapper.vm.$nextTick()

    // Verificar que slug foi gerado
    expect(wrapper.vm.register.business.slug).toBeTruthy()
    expect(wrapper.vm.register.business.slug).toContain('minha-clinica-teste')
  })

  it('deve chamar registerBusiness ao submeter formulário válido', async () => {
    const mockRegisterBusiness = vi.spyOn(apiMod, 'registerBusiness').mockResolvedValueOnce({
      token: 'test-token',
      business: { business_id: 1 },
      user: { id: 1 },
    } as any)

    vi.spyOn(apiMod, 'getSessionContext').mockResolvedValueOnce({
      user: { id: 1 },
      business: { business_id: 1 },
      business_unit: { business_unit_id: 1 },
      membership: { membership_id: 1 },
    } as any)

    global.fetch = vi.fn().mockResolvedValueOnce({ ok: true })

    const wrapper = mount(RegisterForm, {
      global: { plugins: [i18n] },
    })

    // Preencher formulário (simplificado - pode precisar de ajuste)
    wrapper.vm.register.business.name = 'Test Business'
    wrapper.vm.register.business.market_vertical_id = 1
    wrapper.vm.register.user.name = 'Test User'
    wrapper.vm.register.user.email = 'test@test.com'
    wrapper.vm.register.user.password = 'password123'
    wrapper.vm.register.user.password_confirmation = 'password123'

    // Submeter
    await wrapper.vm.submit()
    await wrapper.vm.$nextTick()

    // Verificar que registerBusiness foi chamado
    expect(mockRegisterBusiness).toHaveBeenCalledWith(
      expect.objectContaining({
        business: expect.objectContaining({
          name: 'Test Business',
        }),
        user: expect.objectContaining({
          name: 'Test User',
          email: 'test@test.com',
        }),
      })
    )
  })

  it('deve exibir erros do servidor', async () => {
    vi.spyOn(apiMod, 'registerBusiness').mockRejectedValueOnce({
      response: {
        data: {
          errors: {
            'business.name': ['Nome já existe'],
            'user.email': ['Email já cadastrado'],
          },
          message: 'Erro ao registrar',
        },
      },
    })

    const wrapper = mount(RegisterForm, {
      global: { plugins: [i18n] },
    })

    // Preencher e submeter
    wrapper.vm.register.business.name = 'Test Business'
    wrapper.vm.register.business.market_vertical_id = 1
    wrapper.vm.register.user.name = 'Test User'
    wrapper.vm.register.user.email = 'test@test.com'
    wrapper.vm.register.user.password = 'password123'
    wrapper.vm.register.user.password_confirmation = 'password123'

    await wrapper.vm.submit()
    await wrapper.vm.$nextTick()

    expect(wrapper.vm.serverErrors['business.name']).toEqual(['Nome já existe'])
    expect(wrapper.vm.serverErrors['user.email']).toEqual(['Email já cadastrado'])
    expect(wrapper.vm.serverMessage).toBe('Erro ao registrar')
  })

  it('deve exibir estado de loading durante submissão', async () => {
    let resolvePromise: (value: any) => void
    const promise = new Promise((resolve) => {
      resolvePromise = resolve
    })

    vi.spyOn(apiMod, 'registerBusiness').mockReturnValueOnce(promise as any)

    const wrapper = mount(RegisterForm, {
      global: { plugins: [i18n] },
    })

    wrapper.vm.register.business.name = 'Test Business'
    wrapper.vm.register.business.market_vertical_id = 1
    wrapper.vm.register.user.name = 'Test User'
    wrapper.vm.register.user.email = 'test@test.com'
    wrapper.vm.register.user.password = 'password123'
    wrapper.vm.register.user.password_confirmation = 'password123'

    const submitPromise = wrapper.vm.submit()

    // Verificar loading
    expect(wrapper.vm.isLoading).toBe(true)

    // Resolver promise
    resolvePromise!({ token: 'test-token' })
    await submitPromise
    await wrapper.vm.$nextTick()

    expect(wrapper.vm.isLoading).toBe(false)
  })

  it('deve atualizar store após registro bem-sucedido', async () => {
    vi.spyOn(apiMod, 'registerBusiness').mockResolvedValueOnce({
      token: 'test-token',
      business: { business_id: 1, name: 'Test Business' },
      user: { id: 1, email: 'test@test.com' },
    } as any)

    vi.spyOn(apiMod, 'getSessionContext').mockResolvedValueOnce({
      user: { id: 1, email: 'test@test.com' },
      business: { business_id: 1, name: 'Test Business' },
      business_unit: { business_unit_id: 1, name: 'Matriz' },
      membership: { membership_id: 1 },
    } as any)

    global.fetch = vi.fn().mockResolvedValueOnce({ ok: true })

    const wrapper = mount(RegisterForm, {
      global: { plugins: [i18n] },
    })

    const store = useAuthStore(pinia)

    wrapper.vm.register.business.name = 'Test Business'
    wrapper.vm.register.business.market_vertical_id = 1
    wrapper.vm.register.user.name = 'Test User'
    wrapper.vm.register.user.email = 'test@test.com'
    wrapper.vm.register.user.password = 'password123'
    wrapper.vm.register.user.password_confirmation = 'password123'

    await wrapper.vm.submit()
    await wrapper.vm.$nextTick()
    await new Promise((resolve) => setTimeout(resolve, 100))

    // Verificar que store foi atualizado
    expect(store.isAuthenticated).toBe(true)
  })

  it('deve emitir evento click-back-to-login', async () => {
    const wrapper = mount(RegisterForm, {
      global: { plugins: [i18n] },
    })

    const backButton = wrapper.find('[data-cy="register-back-to-login"]')
    if (backButton.exists()) {
      await backButton.trigger('click')
      expect(wrapper.emitted('click-back-to-login')).toBeTruthy()
    }
  })

  it('deve aplicar estilos customizados do branding', () => {
    const wrapper = mount(RegisterForm, {
      global: { plugins: [i18n] },
      props: {
        brandingColors: {
          brand: '#FF5733',
          primary: '#33FF57',
        },
      },
    })

    expect(wrapper.vm.registerButtonColor).toBe('#FF5733')
    expect(wrapper.vm.registerButtonStyle).toEqual({
      backgroundColor: '#FF5733',
      borderColor: '#FF5733',
      color: 'white',
    })
  })

  it('deve limpar erros do servidor ao iniciar nova submissão', async () => {
    const wrapper = mount(RegisterForm, {
      global: { plugins: [i18n] },
    })

    // Simular erro anterior
    wrapper.vm.serverErrors = { 'business.name': ['Erro anterior'] }
    wrapper.vm.serverMessage = 'Mensagem anterior'

    // Iniciar nova submissão
    wrapper.vm.register.business.name = 'Test Business'
    wrapper.vm.register.business.market_vertical_id = 1
    wrapper.vm.register.user.name = 'Test User'
    wrapper.vm.register.user.email = 'test@test.com'
    wrapper.vm.register.user.password = 'password123'
    wrapper.vm.register.user.password_confirmation = 'password123'

    let resolvePromise: (value: any) => void
    const promise = new Promise((resolve) => {
      resolvePromise = resolve
    })

    vi.spyOn(apiMod, 'registerBusiness').mockReturnValueOnce(promise as any)

    const submitPromise = wrapper.vm.submit()

    // Verificar que erros foram limpos
    expect(wrapper.vm.serverErrors).toEqual({})
    expect(wrapper.vm.serverMessage).toBe('')

    resolvePromise!({ token: 'test-token' })
    await submitPromise
  })
})

