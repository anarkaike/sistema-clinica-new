import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
vi.mock('@inertiajs/vue3', () => ({ router: { visit: vi.fn() } }))
import { router } from '@inertiajs/vue3'
import IndexPage from '../Index.vue'

describe('Users Index Create Button', () => {
  it('navega para /users/create ao clicar', async () => {
    const wrapper = mount(IndexPage, {
      global: {
        plugins: [createPinia()],
        stubs: {
          AppShell: { template: '<div><slot /></div>' },
          Card: { template: '<div><slot /></div>' },
          PaginationBar: { template: '<div></div>' },
          FiltersButton: { template: '<div></div>' },
          CreateUpdateButton: { template: '<button class="create">Novo Usuário</button>' },
        },
      },
    })
    await wrapper.find('.create').trigger('click')
    expect(router.visit).toHaveBeenCalledWith('/users/create')
  })
})

