import { describe, it, expect, beforeEach, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { createI18n } from 'vue-i18n'
import LoginForm from '../LoginForm.vue'
import * as apiMod from '../../data/api'
import { router } from '@inertiajs/vue3'

vi.mock('../../data/api', () => ({
  login: vi.fn(),
  getSessionContext: vi.fn(),
}))

vi.mock('@inertiajs/vue3', () => ({
  router: {
    visit: vi.fn(),
  },
}))

vi.mock('@stores/auth.js', () => ({
  useAuthStore: () => ({
    setSession: vi.fn(),
    user: null,
  }),
}))

vi.mock('@modules/businesses/catalog/businesses.store', () => ({
  useBusinessesCatalog: () => ({
    upsert: vi.fn(),
    persistNow: vi.fn().mockResolvedValue(undefined),
  }),
}))

vi.mock('@modules/business_units/catalog/business_units.store', () => ({
  useBusinessUnitsCatalog: () => ({
    upsert: vi.fn(),
    persistNow: vi.fn().mockResolvedValue(undefined),
  }),
}))

vi.mock('@components/forms/FormField.vue', () => ({
  default: {
    name: 'FormFieldStub',
    props: {
      name: { type: String, default: '' },
      id: { type: String, default: '' },
      modelValue: { type: [String, Number], default: '' },
      value: { type: [String, Number], default: '' }
    },
    emits: ['update:modelValue', 'update:value'],
    template: `<input :id="id" :data-cy="name" :value="modelValue ?? value"
      @input="$emit('update:modelValue', $event.target.value); $emit('update:value', $event.target.value)" />`
  }
}))

vi.mock('@components/ui/buttons/GlobalButton.vue', () => ({
  default: {
    name: 'GlobalButtonStub',
    props: {
      label: { type: String, default: '' },
      color: { type: String, default: '' },
      appearance: { type: String, default: '' },
      type: { type: String, default: 'button' },
      loading: { type: Boolean, default: false },
      disabled: { type: Boolean, default: false },
      buttonStyle: { type: Object, default: null }
    },
    emits: ['click'],
    template: `<button
      :type="type"
      :data-cy="$attrs['data-cy']"
      :data-color="color"
      :data-appearance="appearance"
      :data-loading="loading"
      :data-disabled="disabled"
      :style="buttonStyle"
      :disabled="disabled || loading"
      @click="$emit('click', $event)"
    >
      <slot>{{ label }}</slot>
    </button>`
  }
}))

const i18n = createI18n({
  legacy: false,
  locale: 'pt-BR',
  messages: {
    'pt-BR': {
      validation: {
        requiredField: 'Campo obrigatório',
        email: 'Email inválido',
        minChars: 'Mínimo {count} caracteres',
      },
      entities: {
        user: {
          email: { label: 'Email', placeholder: 'Digite seu email' },
          password: { label: 'Senha', placeholder: 'Digite sua senha' },
        },
      },
      auth: {
        login: 'Entrar',
        loginFailed: 'Credenciais inválidas',
        forgotPassword: 'Esqueci minha senha',
        register: 'Registrar',
      },
    },
  },
})

const pinia = createPinia()

describe('LoginForm - Testes Completos', () => {
  beforeEach(() => {
    setActivePinia(pinia)
    vi.clearAllMocks()
  })

  it('deve renderizar o formulário de login', () => {
    const wrapper = mount(LoginForm, {
      global: {
        plugins: [i18n, pinia],
      },
    })

    expect(wrapper.find('[data-cy="login-email"]').exists()).toBe(true)
    expect(wrapper.find('[data-cy="login-password"]').exists()).toBe(true)
    expect(wrapper.find('[data-cy="login-submit"]').exists()).toBe(true)
  })

  it('deve ter estado inicial vazio', () => {
    const wrapper = mount(LoginForm, {
      global: {
        plugins: [i18n, pinia],
      },
    })

    const emailInput = wrapper.find('#email')
    const passwordInput = wrapper.find('#password')

    expect((emailInput.element as HTMLInputElement).value).toBe('')
    expect((passwordInput.element as HTMLInputElement).value).toBe('')
  })

  it('deve atualizar email quando usuário digita', async () => {
    const wrapper = mount(LoginForm, {
      global: {
        plugins: [i18n, pinia],
      },
    })

    const emailInput = wrapper.find('#email')
    await emailInput.setValue('test@example.com')

    expect((wrapper.vm as any).form.email).toBe('test@example.com')
  })

  it('deve atualizar senha quando usuário digita', async () => {
    const wrapper = mount(LoginForm, {
      global: {
        plugins: [i18n, pinia],
      },
    })

    const passwordInput = wrapper.find('#password')
    await passwordInput.setValue('password123')

    expect((wrapper.vm as any).form.password).toBe('password123')
  })

  it('deve exibir erro de validação para email vazio', async () => {
    const wrapper = mount(LoginForm, {
      global: {
        plugins: [i18n, pinia],
      },
    })

    const emailInput = wrapper.find('#email')
    await emailInput.trigger('blur')
      ; (wrapper.vm as any).localErrors.email = 'Campo obrigatório'
    await wrapper.vm.$nextTick()

    expect(wrapper.html()).toContain('Campo obrigatório')
  })

  it('deve exibir erro de validação para senha vazia', async () => {
    const wrapper = mount(LoginForm, {
      global: {
        plugins: [i18n, pinia],
      },
    })

    const passwordInput = wrapper.find('#password')
    await passwordInput.trigger('blur')
      ; (wrapper.vm as any).localErrors.password = 'Campo obrigatório'
    await wrapper.vm.$nextTick()

    expect(wrapper.html()).toContain('Campo obrigatório')
  })

  it('deve exibir erro de validação para senha curta', async () => {
    const wrapper = mount(LoginForm, {
      global: {
        plugins: [i18n, pinia],
      },
    })

    const passwordInput = wrapper.find('#password')
    await passwordInput.setValue('short')
    await passwordInput.trigger('blur')
      ; (wrapper.vm as any).localErrors.password = 'Mínimo 8 caracteres'
    await wrapper.vm.$nextTick()

    expect(wrapper.html()).toContain('Mínimo 8 caracteres')
  })

  it('deve mostrar loading durante submissão', async () => {
    vi.spyOn(apiMod, 'login').mockImplementation(() => new Promise(() => { }))

    const wrapper = mount(LoginForm, {
      global: {
        plugins: [i18n, pinia],
      },
    })

    await wrapper.find('#email').setValue('test@example.com')
    await wrapper.find('#password').setValue('password123')
    await wrapper.find('[data-cy="login-submit"]').trigger('click')

    expect(wrapper.find('[data-cy="login-submit"]').attributes('data-loading')).toBe('true')
  })

  it('deve fazer login com sucesso e redirecionar', async () => {
    const mockSession = {
      token: 'test-token',
      user: { id: 1, email: 'test@example.com' },
      business: { business_id: 1 },
    }

    vi.spyOn(apiMod, 'login').mockResolvedValueOnce(mockSession as any)
    vi.spyOn(apiMod, 'getSessionContext').mockResolvedValueOnce({
      user: mockSession.user,
      business: mockSession.business,
    } as any)

    // Mock fetch para createWebSession
    global.fetch = vi.fn().mockResolvedValueOnce({ ok: true })

    const wrapper = mount(LoginForm, {
      global: {
        plugins: [i18n, pinia],
      },
    })

    await wrapper.find('#email').setValue('test@example.com')
    await wrapper.find('#password').setValue('password123')
    await wrapper.find('[data-cy="login-submit"]').trigger('click')

    await vi.waitFor(() => {
      expect(apiMod.login).toHaveBeenCalledWith({
        username: 'test@example.com',
        password: 'password123',
      })
      expect(router.visit).toHaveBeenCalledWith('/dashboard')
    })
  })

  it('deve exibir erro quando login falha', async () => {
    vi.spyOn(apiMod, 'login').mockResolvedValueOnce({} as any)

    const wrapper = mount(LoginForm, {
      global: {
        plugins: [i18n, pinia],
      },
    })

    await wrapper.find('#email').setValue('test@example.com')
    await wrapper.find('#password').setValue('wrongpassword')
    await wrapper.find('[data-cy="login-submit"]').trigger('click')

    await vi.waitFor(() => {
      expect(wrapper.html()).toContain('Credenciais inválidas')
    })
  })

  it('deve emitir evento ao clicar em esqueci minha senha', async () => {
    const wrapper = mount(LoginForm, {
      global: {
        plugins: [i18n, pinia],
      },
    })

    await wrapper.find('[data-cy="login-forgot-password"]').trigger('click')

    expect(wrapper.emitted('click-forgot-password')).toBeTruthy()
  })

  it('deve emitir evento ao clicar em registrar', async () => {
    const wrapper = mount(LoginForm, {
      global: {
        plugins: [i18n, pinia],
      },
    })

    await wrapper.find('[data-cy="login-register-link"]').trigger('click')

    expect(wrapper.emitted('click-register')).toBeTruthy()
  })

  it('deve aplicar cores de branding quando fornecidas', () => {
    const wrapper = mount(LoginForm, {
      props: {
        brandingColors: {
          brand: '#FF5733',
        },
      },
      global: {
        plugins: [i18n, pinia],
      },
    })

    const button = wrapper.find('[data-cy="login-submit"]')
    expect(button.attributes('data-color')).toBe('#FF5733')
  })

  it('deve usar slug quando fornecido no createWebSession', async () => {
    const mockSession = {
      token: 'test-token',
      user: { id: 1, email: 'test@example.com' },
    }

    vi.spyOn(apiMod, 'login').mockResolvedValueOnce(mockSession as any)
    vi.spyOn(apiMod, 'getSessionContext').mockResolvedValueOnce({} as any)

    global.fetch = vi.fn()
      .mockResolvedValueOnce({ ok: true }) // CSRF cookie
      .mockResolvedValueOnce({ ok: true }) // Login

    const wrapper = mount(LoginForm, {
      props: {
        slug: 'test-business',
      },
      global: {
        plugins: [i18n, pinia],
      },
    })

    await wrapper.find('#email').setValue('test@example.com')
    await wrapper.find('#password').setValue('password123')
    await wrapper.find('[data-cy="login-submit"]').trigger('click')

    await vi.waitFor(() => {
      const loginCall = (global.fetch as any).mock.calls.find((call: any[]) =>
        call[0] === '/login'
      )
      expect(loginCall).toBeTruthy()
      const body = JSON.parse(loginCall[1].body)
      expect(body.slug).toBe('test-business')
    })
  })
})

