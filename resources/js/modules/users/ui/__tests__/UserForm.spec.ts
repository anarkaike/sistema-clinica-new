import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createTestingPinia } from '@pinia/testing'
import { createI18n } from 'vue-i18n'
import UserForm from '../UserForm.vue'

// 1. Hoist all mocks
const mocks = vi.hoisted(() => ({
  createMutate: vi.fn(),
  updateMutate: vi.fn(),
  clearEditingEntity: vi.fn(),
  getEditingEntity: vi.fn().mockReturnValue(null)
}))

// 2. Mock useEditingEntity
vi.mock('@composables/useEditingEntity', async () => {
  const { computed } = await vi.importActual('vue')
  return {
    useEditingEntity: () => ({
      editingEntity: computed(() => mocks.getEditingEntity()),
      clearEditingEntity: mocks.clearEditingEntity
    })
  }
})

// 3. Mock queries - FIXED PATH
vi.mock('../../data/queries', () => ({
  useCreateUser: () => ({
    mutate: mocks.createMutate,
    mutateAsync: mocks.createMutate,
    isLoading: false
  }),
  useUpdateUser: () => ({
    mutate: mocks.updateMutate,
    mutateAsync: mocks.updateMutate,
    isLoading: false
  })
}))

// 4. Mock child components - FIXED PATHS
vi.mock('@/components/ui/Collapse.vue', () => ({
  default: {
    name: 'Collapse',
    template: '<div class="mock-collapse"><slot /></div>',
    props: ['panels', 'modelValue', 'activeKey']
  }
}))

vi.mock('../forms/UserMainForm.vue', () => ({
  default: { name: 'UserMainForm', template: '<div></div>' }
}))

vi.mock('../forms/UserMainLine.vue', () => ({
  default: { name: 'UserMainLine', template: '<div></div>' }
}))

// Mock Validation schemas to bypass Zod parsing
vi.mock('../../domain/validation', () => ({
  CreateUserInputFrontend: { parse: vi.fn(data => data) },
  UpdateUserInputFrontend: { parse: vi.fn(data => data) }
}))

// 5. Mock useFormErrors to bypass validation
vi.mock('@/composables/useFormErrors', () => ({
  useFormErrors: () => ({
    validate: vi.fn().mockResolvedValue(true),
    getError: vi.fn(),
    getAllErrors: vi.fn().mockReturnValue([]),
    fromApiError: vi.fn(),
    fromZodError: vi.fn(),
    clearError: vi.fn(),
    clearAll: vi.fn()
  })
}))

vi.mock('@stores/auth', async () => {
  const { ref } = await vi.importActual('vue')
  return {
    useAuthStore: () => ({
      businessId: ref(1)
    })
  }
})

describe('UserForm.vue', () => {
  const createWrapper = () => {
    const i18n = createI18n({
      legacy: false,
      locale: 'pt-BR',
      messages: { 'pt-BR': {} }
    })

    return mount(UserForm, {
      global: {
        plugins: [
          createTestingPinia({ 
            createSpy: vi.fn,
            initialState: { auth: { businessId: 1 } }
          }),
          i18n
        ],
        stubs: {
          'a-form': { template: '<form><slot /></form>' }
        }
      }
    })
  }

  beforeEach(() => {
    vi.clearAllMocks()
    mocks.getEditingEntity.mockReturnValue(null)
    
    // Default implementation for mutations to trigger success
    mocks.createMutate.mockImplementation((payload, options) => {
      options?.onSuccess?.(payload)
      return Promise.resolve({ id: 1, ...payload })
    })
    mocks.updateMutate.mockImplementation((args, options) => {
      options?.onSuccess?.(args)
      return Promise.resolve({ id: args.id, ...args.payload })
    })
  })

  it('inicializa com formulário vazio para criação', () => {
    const wrapper = createWrapper()
    const collapse = wrapper.findComponent({ name: 'Collapse' })
    const formValue = collapse.props('modelValue')
    
    expect(formValue.id).toBe(0)
    expect(formValue.name).toBe('')
  })

  it('inicializa com dados do usuário para edição', async () => {
    mocks.getEditingEntity.mockReturnValue({
      id: 123,
      name: 'João Silva',
      email: 'joao@example.com',
      business_id: 1
    })
    
    const wrapper = createWrapper()
    await wrapper.vm.$nextTick()
    
    const collapse = wrapper.findComponent({ name: 'Collapse' })
    const formValue = collapse.props('modelValue')
    
    expect(formValue.id).toBe(123)
    expect(formValue.name).toBe('João Silva')
  })

  it('chama createMutation ao submeter novo usuário', () => {
    const wrapper = createWrapper()
    wrapper.vm.submit()
    
    expect(mocks.createMutate).toHaveBeenCalled()
    const payload = mocks.createMutate.mock.calls[0][0]
    expect(payload.business_id).toBe(1)
  })

  it('chama updateMutation ao submeter edição de usuário', async () => {
    mocks.getEditingEntity.mockReturnValue({
      id: 123,
      name: 'João Editado',
      email: 'joao@example.com',
      business_id: 1
    })
    
    const wrapper = createWrapper()
    await wrapper.vm.$nextTick()
    
    wrapper.vm.submit()
    
    expect(mocks.updateMutate).toHaveBeenCalled()
    const args = mocks.updateMutate.mock.calls[0][0]
    expect(args.id).toBe(123)
    expect(args.payload.name).toBe('João Editado')
  })

  it('limpa editingEntity após sucesso na criação', async () => {
    const wrapper = createWrapper()
    await wrapper.vm.submit()
    
    expect(wrapper.emitted('close')).toBeTruthy()
    expect(mocks.clearEditingEntity).toHaveBeenCalled()
  })

  it('limpa editingEntity após sucesso na atualização', async () => {
    mocks.getEditingEntity.mockReturnValue({ id: 1 })
    
    const wrapper = createWrapper()
    await wrapper.vm.$nextTick()
    
    await wrapper.vm.submit()
    
    expect(wrapper.emitted('close')).toBeTruthy()
    expect(mocks.clearEditingEntity).toHaveBeenCalled()
  })
})
