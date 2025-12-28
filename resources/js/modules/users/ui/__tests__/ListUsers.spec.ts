import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createI18n } from 'vue-i18n'
import { createTestingPinia } from '@pinia/testing'
import { useListUsers } from '../data/queries'
import ListUsers from '../ListUsers.vue'
import { useUsersCatalog } from '@modules/users/catalog/users.store'

// Mock do useListUsers
vi.mock('../data/queries', () => ({
  useListUsers: vi.fn(() => ({
    data: { value: { data: [] } },
    isLoading: false,
    isFetching: false,
    refetch: vi.fn()
  }))
}))

// Mock do useFilteredPagedList
vi.mock('@common/lists/useFilteredPagedList', () => ({
  useFilteredPagedList: vi.fn(() => ({
    items: { value: [] }
  }))
}))

const i18n = createI18n({
  legacy: false,
  locale: 'pt-BR',
  messages: {
    'pt-BR': {
      'common.user': 'Usuário'
    }
  }
})

describe('ListUsers', () => {
  const createWrapper = (props = {}) => {
    return mount(ListUsers, {
      global: {
        plugins: [createTestingPinia({ createSpy: vi.fn }), i18n]
      },
      props: {
        businessId: 1,
        search: '',
        searchLive: '',
        page: 1,
        per_page: 10,
        filters: {},
        ...props
      }
    })
  }

  const mockUser = (id, overrides = {}) => ({
    id,
    name: `User ${id}`,
    email: `user${id}@example.com`,
    phone: `1199999${id.toString().padStart(4, '0')}`,
    role: 'Operador',
    membership: {
      membership_id: id,
      business_id: 1,
      role_id: 1,
      role: {
        id: 1,
        role_name: 'Operador',
        slug: 'operador'
      }
    },
    ...overrides
  })

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renderiza nome e subtítulo formatado', async () => {
    const store = useUsersCatalog()
    store.records = new Map([[1, mockUser(1)]])

    const wrapper = createWrapper()

    expect(wrapper.text()).toContain('User 1')
    expect(wrapper.text()).toContain('Operador • user1@example.com • 11999990001')
  })

  it('renderiza inicial sem usuários', () => {
    const wrapper = createWrapper()
    // Verifica se o componente foi renderizado sem erros
    expect(wrapper.exists()).toBe(true)
  })

  it('emite evento de edição ao clicar no botão de editar', async () => {
    const store = useUsersCatalog()
    const user = mockUser(1)
    store.records = new Map([[1, user]])

    const wrapper = createWrapper()

    // Encontra e clica no botão de edição
    await wrapper.find('[aria-label="Editar"]').trigger('click')

    // Verifica se o evento foi emitido com o usuário correto
    expect(wrapper.emitted('edit-click')).toBeTruthy()
    expect(wrapper.emitted('edit-click')[0]).toEqual([user])
  })

  it('emite evento de exclusão ao clicar no botão de deletar', async () => {
    const store = useUsersCatalog()
    const user = mockUser(1)
    store.records = new Map([[1, user]])

    const wrapper = createWrapper()

    // Encontra e clica no botão de deletar
    await wrapper.find('[aria-label="Excluir"]').trigger('click')

    // Verifica se o evento foi emitido com o usuário correto
    expect(wrapper.emitted('delete-click')).toBeTruthy()
    expect(wrapper.emitted('delete-click')[0]).toEqual([user])
  })

  it('renderiza o slot expandido com UserExpandedCard', async () => {
    const store = useUsersCatalog()
    const user = mockUser(1)
    store.records = new Map([[1, user]])

    const wrapper = createWrapper()

    // Expande o item
    await wrapper.find('[aria-label="Expandir"]').trigger('click')

    // Verifica se o UserExpandedCard foi renderizado
    expect(wrapper.findComponent({ name: 'UserExpandedCard' }).exists()).toBe(true)

    // Verifica se as props estão corretas
    expect(wrapper.findComponent({ name: 'UserExpandedCard' }).props('user')).toEqual(user)
  })

  it('filtra usuários com base na busca', async () => {
    const store = useUsersCatalog()
    store.records = new Map([
      [1, mockUser(1, { name: 'João Silva' })],
      [2, mockUser(2, { name: 'Maria Santos' })]
    ])

    const wrapper = createWrapper({ searchLive: 'João' })

    // Verifica se o useFilteredPagedList foi chamado com os parâmetros corretos
    const { useFilteredPagedList } = await import('@common/lists/useFilteredPagedList')

    // Verifica se a função de filtro está sendo usada corretamente
    const filterFn = useFilteredPagedList.mock.calls[0][1].matchFn
    const joao = mockUser(1, { name: 'João Silva' })
    const maria = mockUser(2, { name: 'Maria Santos' })

    expect(filterFn(joao, 'João', 1)).toBe(true)
    expect(filterFn(maria, 'João', 1)).toBe(false)
  })
})

