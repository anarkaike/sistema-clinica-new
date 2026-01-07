import { nextTick } from 'vue'
import { flushPromises, mount } from '@vue/test-utils'
import { createTestingPinia } from '@pinia/testing'
import Edit from '../Edit.vue'
import { useUserById, useUpdateUser } from '@modules/users/data/queries'

const routerMock = vi.hoisted(() => ({
  visit: vi.fn()
}))

vi.mock('@inertiajs/vue3', () => ({
  router: routerMock,
  usePage: vi.fn(() => ({ props: { id: 1 } }))
}))
vi.mock('vue-i18n', () => ({ useI18n: () => ({ t: (k: any) => (typeof k === 'string' ? k : k?.message || '') }) }))

vi.mock('@/modules/users/data/queries')

describe('Users Edit Submit Fail', () => {
  beforeEach(() => {
    routerMock.visit.mockClear()
    vi.mocked(useUserById).mockReturnValue({
      data: { value: { id: 1, name: 'Test User', email: 'test@example.com', phone: '123456789', role: 'user' } },
      refetch: vi.fn(() =>
        Promise.resolve({
          data: {
            value: { id: 1, name: 'Test User', email: 'test@example.com', phone: '123456789', role: 'user' }
          }
        })
      )
    } as any)
    vi.mocked(useUpdateUser).mockReturnValue({
      mutateAsync: vi.fn(() => Promise.reject(new Error('Failed to save')))
    } as any)
  })

  it('exibe erro ao falhar ao salvar', async () => {
    const wrapper = mount(Edit, {
      global: {
        plugins: [
          createTestingPinia({
            stubActions: false
          })
        ],
        stubs: {
          AppShell: { template: '<div><slot /></div>' }
        }
      }
    })

    await flushPromises()
    await nextTick()

    wrapper.vm.form.name = 'Test User'
    wrapper.vm.form.email = 'test@example.com'
    await nextTick()

    await wrapper.find('button[type="submit"]').trigger('submit')
    await flushPromises()

    expect(routerMock.visit).not.toHaveBeenCalled()
    expect(wrapper.html()).toContain('users.saveFailed')
  })
})
