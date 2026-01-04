import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
vi.mock('@inertiajs/vue3', () => ({ router: { visit: vi.fn() } }))
vi.mock('@services/http', () => ({
  getJSON: vi.fn().mockResolvedValue({ data: [], meta: {} }),
  getJSONNoCache: vi.fn().mockResolvedValue({ data: [], meta: {} }),
  postJSON: vi.fn().mockResolvedValue({ data: {} }),
  putJSON: vi.fn().mockResolvedValue({ data: {} }),
  deleteJSON: vi.fn().mockResolvedValue({})
}))
vi.mock('../../modules/services/data/queries', () => ({
  useListServices: () => ({
    data: { value: { ids: [], rows: [] } },
  }),
}))
import IndexPage from '../Index.vue'

describe('Services Index Create Button', () => {
  it('navega para /services/create ao clicar', async () => {
    const wrapper = mount(IndexPage, {
      global: {
        plugins: [createPinia()],
        stubs: {
          AppShell: { template: '<div><slot /></div>' },
          Card: { template: '<div><slot /></div>' },
          PaginationBar: { template: '<div></div>' },
          FiltersButton: { template: '<div></div>' },
          CreateUpdateButton: { template: '<button class="create">Novo Serviço</button>' },
        },
      },
    })
    await wrapper.find('.create').trigger('click')
    expect(router.visit).toHaveBeenCalledWith('/services/create')
  })
})

