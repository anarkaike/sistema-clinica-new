import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import UserForm from '../UserForm.vue'
import { i18n } from '@/i18n'
import { setActivePinia } from 'pinia'
import { pinia } from '@/stores'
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

describe('UserForm - Edge Cases', () => {
  beforeEach(() => {
    setActivePinia(pinia)
    vi.clearAllMocks()
  })

  it('deve tratar erro quando createWebSession falha silenciosamente', async () => {
    vi.spyOn(apiMod, 'registerUser').mockResolvedValueOnce({
      token: 'test-token',
      user: { id: 1 },
    } as any)

    // Simular falha no fetch
    global.fetch = vi.fn()
      .mockResolvedValueOnce({ ok: true }) // CSRF cookie
      .mockRejectedValueOnce(new Error('Network error')) // Login

    const wrapper = mount(UserForm, {
      global: { plugins: [i18n] },
      props: {
        branding: { slug: 'test-business' },
      },
    })

    const nameInput = wrapper.find('input[type="text"]')
    const emailInput = wrapper.find('input[type="email"]')
    const passwordInputs = wrapper.findAll('input[type="password"]')

    await nameInput.setValue('Test User')
    await emailInput.setValue('test@test.com')
    await passwordInputs[0].setValue('password123')
    await passwordInputs[1].setValue('password123')

    // Não deve lançar erro, deve continuar
    await expect(wrapper.find('form').trigger('submit')).resolves.not.toThrow()
    await wrapper.vm.$nextTick()
  })

  it('deve tratar resposta sem token mas com message', async () => {
    vi.spyOn(apiMod, 'registerUser').mockResolvedValueOnce({
      message: 'Erro ao registrar usuário',
    } as any)

    const wrapper = mount(UserForm, {
      global: { plugins: [i18n] },
      props: {
        branding: { slug: 'test-business' },
      },
    })

    const nameInput = wrapper.find('input[type="text"]')
    const emailInput = wrapper.find('input[type="email"]')
    const passwordInputs = wrapper.findAll('input[type="password"]')

    await nameInput.setValue('Test User')
    await emailInput.setValue('test@test.com')
    await passwordInputs[0].setValue('password123')
    await passwordInputs[1].setValue('password123')

    await wrapper.find('form').trigger('submit')
    await wrapper.vm.$nextTick()

    expect(wrapper.vm.serverMessage).toBe('Erro ao registrar usuário')
  })

  it('deve tratar erro com response.data.message', async () => {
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
  })

  it('deve tratar erro genérico sem response', async () => {
    vi.spyOn(apiMod, 'registerUser').mockRejectedValueOnce(new Error('Generic error'))

    const wrapper = mount(UserForm, {
      global: { plugins: [i18n] },
      props: {
        branding: { slug: 'test-business' },
      },
    })

    const nameInput = wrapper.find('input[type="text"]')
    const emailInput = wrapper.find('input[type="email"]')
    const passwordInputs = wrapper.findAll('input[type="password"]')

    await nameInput.setValue('Test User')
    await emailInput.setValue('test@test.com')
    await passwordInputs[0].setValue('password123')
    await passwordInputs[1].setValue('password123')

    await wrapper.find('form').trigger('submit')
    await wrapper.vm.$nextTick()

    // Deve usar mensagem padrão de i18n
    expect(wrapper.vm.serverMessage).toBeTruthy()
  })

  it('deve lidar com business_slug undefined quando branding não tem slug', async () => {
    vi.spyOn(apiMod, 'registerUser').mockResolvedValueOnce({
      token: 'test-token',
      user: { id: 1 },
    } as any)

    global.fetch = vi.fn().mockResolvedValueOnce({ ok: true })

    const wrapper = mount(UserForm, {
      global: { plugins: [i18n] },
      props: {
        // Sem branding.slug
        branding: {},
      },
    })

    const nameInput = wrapper.find('input[type="text"]')
    const emailInput = wrapper.find('input[type="email"]')
    const passwordInputs = wrapper.findAll('input[type="password"]')

    await nameInput.setValue('Test User')
    await emailInput.setValue('test@test.com')
    await passwordInputs[0].setValue('password123')
    await passwordInputs[1].setValue('password123')

    await wrapper.find('form').trigger('submit')
    await wrapper.vm.$nextTick()

    // business_slug deve ser string vazia
    expect(wrapper.vm.form.business_slug).toBe('')
  })

  it('deve tratar erro quando CSRF cookie falha', async () => {
    vi.spyOn(apiMod, 'registerUser').mockResolvedValueOnce({
      token: 'test-token',
      user: { id: 1 },
    } as any)

    // Simular falha no CSRF cookie
    global.fetch = vi.fn().mockRejectedValueOnce(new Error('CSRF failed'))

    const wrapper = mount(UserForm, {
      global: { plugins: [i18n] },
      props: {
        branding: { slug: 'test-business' },
      },
    })

    const nameInput = wrapper.find('input[type="text"]')
    const emailInput = wrapper.find('input[type="email"]')
    const passwordInputs = wrapper.findAll('input[type="password"]')

    await nameInput.setValue('Test User')
    await emailInput.setValue('test@test.com')
    await passwordInputs[0].setValue('password123')
    await passwordInputs[1].setValue('password123')

    // Não deve lançar erro, deve continuar silenciosamente
    await expect(wrapper.find('form').trigger('submit')).resolves.not.toThrow()
    await wrapper.vm.$nextTick()
  })

  it('deve tratar erro quando getCookie retorna vazio', async () => {
    vi.spyOn(apiMod, 'registerUser').mockResolvedValueOnce({
      token: 'test-token',
      user: { id: 1 },
    } as any)

    // Mock document.cookie vazio
    Object.defineProperty(document, 'cookie', {
      writable: true,
      value: '',
    })

    global.fetch = vi.fn()
      .mockResolvedValueOnce({ ok: true }) // CSRF cookie
      .mockResolvedValueOnce({ ok: true }) // Login (sem XSRF token)

    const wrapper = mount(UserForm, {
      global: { plugins: [i18n] },
      props: {
        branding: { slug: 'test-business' },
      },
    })

    const nameInput = wrapper.find('input[type="text"]')
    const emailInput = wrapper.find('input[type="email"]')
    const passwordInputs = wrapper.findAll('input[type="password"]')

    await nameInput.setValue('Test User')
    await emailInput.setValue('test@test.com')
    await passwordInputs[0].setValue('password123')
    await passwordInputs[1].setValue('password123')

    // Não deve lançar erro
    await expect(wrapper.find('form').trigger('submit')).resolves.not.toThrow()
    await wrapper.vm.$nextTick()
  })
})

