import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import RegisterForm from '../RegisterForm.vue'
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
  registerBusiness: vi.fn(),
  getSessionContext: vi.fn(),
}))

describe('RegisterForm - Edge Cases', () => {
  beforeEach(() => {
    setActivePinia(pinia)
    vi.clearAllMocks()
  })

  it('deve tratar erro quando getSessionContext falha silenciosamente', async () => {
    vi.spyOn(apiMod, 'registerBusiness').mockResolvedValueOnce({
      token: 'test-token',
      business: { business_id: 1 },
      user: { id: 1 },
    } as any)

    vi.spyOn(apiMod, 'getSessionContext').mockRejectedValueOnce(new Error('Session context failed'))

    global.fetch = vi.fn().mockResolvedValueOnce({ ok: true })

    const wrapper = mount(RegisterForm, {
      global: { plugins: [i18n] },
    })

    wrapper.vm.register.business.name = 'Test Business'
    wrapper.vm.register.business.market_vertical_id = 1
    wrapper.vm.register.user.name = 'Test User'
    wrapper.vm.register.user.email = 'test@test.com'
    wrapper.vm.register.user.password = 'password123'
    wrapper.vm.register.user.password_confirmation = 'password123'

    // Não deve lançar erro, deve continuar
    await expect(wrapper.vm.submit()).resolves.not.toThrow()
    await wrapper.vm.$nextTick()
  })

  it('deve tratar erro quando createWebSession falha silenciosamente', async () => {
    vi.spyOn(apiMod, 'registerBusiness').mockResolvedValueOnce({
      token: 'test-token',
      business: { business_id: 1 },
      user: { id: 1 },
    } as any)

    vi.spyOn(apiMod, 'getSessionContext').mockResolvedValueOnce({
      user: { id: 1 },
      business: { business_id: 1 },
    } as any)

    // Simular falha no fetch
    global.fetch = vi.fn().mockRejectedValueOnce(new Error('Network error'))

    const wrapper = mount(RegisterForm, {
      global: { plugins: [i18n] },
    })

    wrapper.vm.register.business.name = 'Test Business'
    wrapper.vm.register.business.market_vertical_id = 1
    wrapper.vm.register.user.name = 'Test User'
    wrapper.vm.register.user.email = 'test@test.com'
    wrapper.vm.register.user.password = 'password123'
    wrapper.vm.register.user.password_confirmation = 'password123'

    // Não deve lançar erro, deve continuar
    await expect(wrapper.vm.submit()).resolves.not.toThrow()
    await wrapper.vm.$nextTick()
  })

  it('deve tratar resposta sem token mas com errors', async () => {
    vi.spyOn(apiMod, 'registerBusiness').mockResolvedValueOnce({
      errors: {
        'business.name': ['Nome já existe'],
      },
      message: 'Erro ao registrar',
    } as any)

    const wrapper = mount(RegisterForm, {
      global: { plugins: [i18n] },
    })

    wrapper.vm.register.business.name = 'Test Business'
    wrapper.vm.register.business.market_vertical_id = 1
    wrapper.vm.register.user.name = 'Test User'
    wrapper.vm.register.user.email = 'test@test.com'
    wrapper.vm.register.user.password = 'password123'
    wrapper.vm.register.user.password_confirmation = 'password123'

    await wrapper.vm.submit()
    await wrapper.vm.$nextTick()

    expect(wrapper.vm.serverErrors['business.name']).toEqual(['Nome já existe'])
    expect(wrapper.vm.serverMessage).toBe('Erro ao registrar')
  })

  it('deve tratar erro com response.data.detail', async () => {
    vi.spyOn(apiMod, 'registerBusiness').mockRejectedValueOnce({
      response: {
        data: {
          detail: 'Detalhe do erro',
        },
      },
    })

    const wrapper = mount(RegisterForm, {
      global: { plugins: [i18n] },
    })

    wrapper.vm.register.business.name = 'Test Business'
    wrapper.vm.register.business.market_vertical_id = 1
    wrapper.vm.register.user.name = 'Test User'
    wrapper.vm.register.user.email = 'test@test.com'
    wrapper.vm.register.user.password = 'password123'
    wrapper.vm.register.user.password_confirmation = 'password123'

    await wrapper.vm.submit()
    await wrapper.vm.$nextTick()

    expect(wrapper.vm.serverMessage).toBe('Detalhe do erro')
  })

  it('deve tratar erro genérico sem response', async () => {
    vi.spyOn(apiMod, 'registerBusiness').mockRejectedValueOnce(new Error('Generic error'))

    const wrapper = mount(RegisterForm, {
      global: { plugins: [i18n] },
    })

    wrapper.vm.register.business.name = 'Test Business'
    wrapper.vm.register.business.market_vertical_id = 1
    wrapper.vm.register.user.name = 'Test User'
    wrapper.vm.register.user.email = 'test@test.com'
    wrapper.vm.register.user.password = 'password123'
    wrapper.vm.register.user.password_confirmation = 'password123'

    await wrapper.vm.submit()
    await wrapper.vm.$nextTick()

    expect(wrapper.vm.serverMessage).toBe('Erro ao registrar business. Tente novamente.')
  })

  it('não deve redirecionar em modo test', async () => {
    const originalMode = import.meta.env.MODE
    import.meta.env.MODE = 'test'

    vi.spyOn(apiMod, 'registerBusiness').mockResolvedValueOnce({
      token: 'test-token',
      business: { business_id: 1 },
      user: { id: 1 },
    } as any)

    vi.spyOn(apiMod, 'getSessionContext').mockResolvedValueOnce({
      user: { id: 1 },
      business: { business_id: 1 },
    } as any)

    global.fetch = vi.fn().mockResolvedValueOnce({ ok: true })

    const mockVisit = vi.fn()
    vi.mocked(router.visit).mockImplementation(mockVisit)

    const wrapper = mount(RegisterForm, {
      global: { plugins: [i18n] },
    })

    wrapper.vm.register.business.name = 'Test Business'
    wrapper.vm.register.business.market_vertical_id = 1
    wrapper.vm.register.user.name = 'Test User'
    wrapper.vm.register.user.email = 'test@test.com'
    wrapper.vm.register.user.password = 'password123'
    wrapper.vm.register.user.password_confirmation = 'password123'

    await wrapper.vm.submit()
    await wrapper.vm.$nextTick()
    await new Promise((resolve) => setTimeout(resolve, 100))

    // Não deve chamar router.visit em modo test
    expect(mockVisit).not.toHaveBeenCalled()

    import.meta.env.MODE = originalMode
  })

  it('deve lidar com business_id null no session context', async () => {
    vi.spyOn(apiMod, 'registerBusiness').mockResolvedValueOnce({
      token: 'test-token',
      business: { business_id: null }, // business_id null
      user: { id: 1, business_id: null },
    } as any)

    vi.spyOn(apiMod, 'getSessionContext').mockResolvedValueOnce({
      user: { id: 1 },
      business: { business_id: null },
    } as any)

    global.fetch = vi.fn().mockResolvedValueOnce({ ok: true })

    const wrapper = mount(RegisterForm, {
      global: { plugins: [i18n] },
    })

    wrapper.vm.register.business.name = 'Test Business'
    wrapper.vm.register.business.market_vertical_id = 1
    wrapper.vm.register.user.name = 'Test User'
    wrapper.vm.register.user.email = 'test@test.com'
    wrapper.vm.register.user.password = 'password123'
    wrapper.vm.register.user.password_confirmation = 'password123'

    // Não deve lançar erro
    await expect(wrapper.vm.submit()).resolves.not.toThrow()
    await wrapper.vm.$nextTick()
  })

  it('deve lidar com session context retornando null para business', async () => {
    vi.spyOn(apiMod, 'registerBusiness').mockResolvedValueOnce({
      token: 'test-token',
      business: { business_id: 1 },
      user: { id: 1 },
    } as any)

    vi.spyOn(apiMod, 'getSessionContext').mockResolvedValueOnce({
      user: { id: 1 },
      business: null, // business null
      business_unit: null,
      membership: null,
    } as any)

    global.fetch = vi.fn().mockResolvedValueOnce({ ok: true })

    const wrapper = mount(RegisterForm, {
      global: { plugins: [i18n] },
    })

    wrapper.vm.register.business.name = 'Test Business'
    wrapper.vm.register.business.market_vertical_id = 1
    wrapper.vm.register.user.name = 'Test User'
    wrapper.vm.register.user.email = 'test@test.com'
    wrapper.vm.register.user.password = 'password123'
    wrapper.vm.register.user.password_confirmation = 'password123'

    // Não deve lançar erro
    await expect(wrapper.vm.submit()).resolves.not.toThrow()
    await wrapper.vm.$nextTick()
  })
})

