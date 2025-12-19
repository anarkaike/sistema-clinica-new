import { nextTick, ref } from 'vue';
import { flushPromises, mount } from '@vue/test-utils';
import { createPinia } from 'pinia';
import Edit from '../Edit.vue';
import { useUserById } from '@/modules/users/data/queries';

vi.mock('@inertiajs/vue3', () => ({ router: { visit: vi.fn() }, usePage: vi.fn(() => ({ props: { id: 1 } })) }))
vi.mock('vue-i18n', () => ({ useI18n: () => ({ t: (k: any) => (typeof k === 'string' ? k : '') }) }))

vi.mock('@/modules/users/data/queries', () => {
  const mockUser = {
    id: 1,
    name: 'Test User',
    email: 'test@example.com',
    phone: '123456789',
    role: 'user',
  };

  return {
    useUserById: vi.fn(() => ({
      data: ref(mockUser), // Directly return mockUser data
      refetch: vi.fn(() => Promise.resolve({ data: ref(mockUser) })), // refetch also returns mockUser
    })),
    useUpdateUser: vi.fn(() => ({
      mutateAsync: vi.fn(() => Promise.reject(new Error('Failed to save'))), // Mock mutation to fail
    })),
  };
});

describe('Users Edit Submit Fail', () => {
  it('exibe erro ao falhar ao salvar', async () => {
    const wrapper = mount(Edit, { global: { plugins: [createPinia()], stubs: { AppShell: { template: '<div><slot /></div>' } } } })
    await flushPromises()
    await wrapper.vm.$nextTick(); // Ensure component re-renders after data is loaded
    await nextTick(); // Ensure component re-renders after data is loaded

    // Wait for the loaded state to become true
    while (!wrapper.vm.loaded) {
      await nextTick();
    }

    // Wait for the input field to be rendered
    let nameInput = wrapper.find('[v-model="form.name"]');
    while (!nameInput.exists()) {
      await nextTick();
      nameInput = wrapper.find('[v-model="form.name"]');
    }
    await nameInput.setValue('Test User');
    await nextTick();
    await wrapper.find('[v-model="form.email"]').setValue('test@example.com');
    await nextTick()

    await wrapper.find('button[type="submit"]').trigger('submit')
    await flushPromises()

    expect(router.visit).not.toHaveBeenCalled()
    expect(wrapper.html()).toContain('users.saveFailed')
  })
})