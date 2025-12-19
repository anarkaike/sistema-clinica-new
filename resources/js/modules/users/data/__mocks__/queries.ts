import { ref } from 'vue';

export const useUserById = vi.fn((id) => {
  const user = ref({
    id: id,
    name: 'Test User',
    email: 'test@example.com',
    created_at: '2023-01-01T00:00:00.000Z',
    updated_at: '2023-01-01T00:00:00.000Z',
  });
  const loading = ref(false);
  const error = ref(null);

  const fetchUser = vi.fn(() => {
    loading.value = false;
    user.value = {
      id: id,
      name: 'Test User',
      email: 'test@example.com',
      created_at: '2023-01-01T00:00:00.000Z',
      updated_at: '2023-01-01T00:00:00.000Z',
    };
  });

  const refetch = vi.fn(() => {
    loading.value = false;
    user.value = {
      id: id,
      name: 'Test User',
      email: 'test@example.com',
      created_at: '2023-01-01T00:00:00.000Z',
      updated_at: '2023-01-01T00:00:00.000Z',
    };
  });

  return {
    user,
    loading,
    error,
    fetchUser,
    refetch,
  };
});

export const useUpdateUser = vi.fn(() => {
  const updating = ref(false);
  const error = ref(null);
  const updateUser = vi.fn(() => Promise.resolve());
  return { updating, error, updateUser };
});
