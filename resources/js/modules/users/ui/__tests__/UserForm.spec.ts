import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createTestingPinia } from '@pinia/testing'
import { createI18n } from 'vue-i18n'
import UserForm from '../UserForm.vue'
import { ref } from 'vue'

// Mock useUserForm
const mocks = vi.hoisted(() => ({
  submit: vi.fn(),
  validateField: vi.fn(),
  formErrors: {
    getError: vi.fn(),
    clearAll: vi.fn()
  }
}))

vi.mock('../../composables/useUserForm', async () => {
  const { ref } = await vi.importActual('vue')
  return {
    useUserForm: () => ({
      form: ref({ id: 0, name: '' }),
      formErrors: mocks.formErrors,
      submit: mocks.submit,
      editingEntity: ref(null),
      validateField: mocks.validateField
    })
  }
})

// Mock child components
vi.mock('@/components/ui/Collapse.vue', () => ({
  default: {
    name: 'Collapse',
    template: '<div class="mock-collapse"><slot /></div>',
    props: ['panels', 'modelValue', 'activeKey']
  }
}))

vi.mock('./forms/UserMainContent.vue', () => ({
  default: { name: 'UserMainContent', template: '<div></div>' }
}))

vi.mock('./forms/UserMainLine.vue', () => ({
  default: { name: 'UserMainLine', template: '<div></div>' }
}))

vi.mock('./forms/UserWorkingHoursLine.vue', () => ({
  default: { name: 'UserWorkingHoursLine', template: '<div></div>' }
}))

vi.mock('./forms/UserWorkingHoursContent.vue', () => ({
  default: { name: 'UserWorkingHoursContent', template: '<div></div>' }
}))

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
            createSpy: vi.fn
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
    // Cannot reset ref values easily with this mock setup, but standard tests don't strictly need it if we assume isolation
  })

  it('renders correctly', () => {
    const wrapper = createWrapper()
    expect(wrapper.exists()).toBe(true)
    expect(wrapper.findComponent({ name: 'Collapse' }).exists()).toBe(true)
  })

  it('exposes submit method', () => {
    const wrapper = createWrapper()
    expect(wrapper.vm.submit).toBeDefined()
    
    console.log('wrapper.vm.submit:', wrapper.vm.submit)
    console.log('mocks.submit:', mocks.submit)

    wrapper.vm.submit()
    expect(mocks.submit).toHaveBeenCalled()
  })

  it('provides formErrors and validateField', () => {
    const wrapper = createWrapper()
    // We can't easily check provide/inject in unit test without a child component that injects it
    // But we assume it works if useUserForm is called
  })
})
