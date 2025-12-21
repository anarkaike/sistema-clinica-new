import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import ServiceCategoryList from '../ServiceCategoryList.vue'
import AppModal from '@components/ui/AppModal.vue'
import { useAuthStore } from '@/stores/auth'
import { pinia } from '@/stores'
import { getJSON } from '@/services/http'

vi.mock('@/services/http', () => ({
  getJSON: vi.fn(async () => ({ data: [], meta: {} })),
  getJSONNoCache: vi.fn(async () => ({ data: [], meta: {} })),
  postJSON: vi.fn(async () => ({ data: { id: 1, business_id: 1, business_unit_id: 2, name: 'Categoria', is_active: true } })),
  putJSON: vi.fn(async () => ({ data: { id: 1, business_id: 1, business_unit_id: 2, name: 'Categoria', is_active: true } })),
  deleteJSON: vi.fn(async () => ({ id: 1 })),
}))

describe('ServiceCategoryList', () => {
  beforeEach(() => {
    vi.mocked(getJSON).mockClear()
    const auth = useAuthStore(pinia)
    auth.$patch({
      user: { id: 1, business_id: 1 },
      business: { business_id: 1 },
    })
  })

  it('renderiza botão de cadastrar e abre modal ao clicar', async () => {
    const wrapper = mount(ServiceCategoryList, {
      props: { businessUnit: { business_unit_id: 2 } },
    })

    expect(wrapper.text()).toContain('Cadastrar novo')

    const createButton = wrapper.find('[data-cy="settings-service-category-create"]')
    expect(createButton.exists()).toBe(true)

    await createButton.trigger('click')

    const modal = wrapper.findComponent(AppModal)
    expect(modal.exists()).toBe(true)
    expect(modal.props('open')).toBe(true)
  })

  it('chama API com business_id e filtro business_unit_id', async () => {
    mount(ServiceCategoryList, {
      props: { businessUnit: { business_unit_id: 2 } },
    })

    expect(getJSON).toHaveBeenCalled()

    const [url, config] = vi.mocked(getJSON).mock.calls[0]
    expect(url).toBe('/v1/service-categories')
    expect(config).toEqual(
      expect.objectContaining({
        params: expect.objectContaining({
          business_id: 1,
          business_unit_id: 2,
          page: 1,
          limit: 50,
        }),
      })
    )
  })
})


