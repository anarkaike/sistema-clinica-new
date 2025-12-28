import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createI18n } from 'vue-i18n'
import { createTestingPinia } from '@pinia/testing'
import { useListUsers } from '../data/queries'
import ListUsers from '../ListUsers.vue'
import { useUsersCatalog } from '@modules/users/catalog/users.store'
import { computed, unref } from 'vue'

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
vi.mock('@common/lists/useFilteredPagedList', async () => {
  const { computed, unref } = await vi.importActual('vue')
  return {
    useFilteredPagedList: vi.fn((itemsRef) => ({
      items: computed(() => {
        const val = unref(itemsRef)
        return val instanceof Map ? Array.from(val.values()) : []
      })
    }))
  }
})

describe('ListUsers', () => {
  const createWrapper = (props = {}) => {
    const i18n = createI18n({
      legacy: false,
      locale: 'pt-BR',
      messages: {
        'pt-BR': {
          'common.user': 'Usuário',
          'common.edit': 'Editar',
          'common.delete': 'Excluir',
          'common.view': 'Visualizar',
          'common.analyze': 'Analisar',
          'common.expand': 'Expandir',
          'common.collapse': 'Recolher',
          'common.confirm': 'Confirmar',
          'common.cancel': 'Cancelar',
          'common.confirmDeletePermanent': 'Tem certeza que deseja excluir?',
          'Commons.text.sem_detalhes': 'Sem detalhes',
          'users.details.title': 'Detalhes',
          'common.created_at': 'Criado em',
          'users.fields.role': 'Função',
          'users.fields.phone': 'Telefone'
        }
      }
    })

    return mount(ListUsers, {
      global: {
        plugins: [createTestingPinia({ createSpy: vi.fn, stubActions: false }), i18n]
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
    const wrapper = createWrapper()
    const store = useUsersCatalog()
    store.records = new Map([[1, mockUser(1)]])
    
    await wrapper.vm.$nextTick()

    expect(wrapper.text()).toContain('User 1')
    expect(wrapper.text()).toContain('Operador • user1@example.com • 11999990001')
  })

  it('renderiza inicial sem usuários', () => {
    const wrapper = createWrapper()
    // Verifica se o componente foi renderizado sem erros
    expect(wrapper.exists()).toBe(true)
  })

  it('emite evento de edição ao clicar no botão de editar', async () => {
    const wrapper = createWrapper()
    const store = useUsersCatalog()
    const user = mockUser(1)
    store.records = new Map([[1, user]])
    
    await wrapper.vm.$nextTick()

    // Encontra e clica no botão de edição
    const btn = wrapper.find('[aria-label="Editar"]')
    expect(btn.exists()).toBe(true)
    await btn.trigger('click')

    // Verifica se o evento foi emitido com o usuário correto
    expect(wrapper.emitted('edit-click')).toBeTruthy()
    expect(wrapper.emitted('edit-click')[0]).toEqual([user])
  })

  it('emite evento de exclusão ao confirmar a exclusão', async () => {
    const wrapper = createWrapper()
    const store = useUsersCatalog()
    const user = mockUser(1)
    store.records = new Map([[1, user]])
    
    await wrapper.vm.$nextTick()

    // Encontra o componente DeleteConfirmButton
    // Como temos apenas um usuário, haverá apenas um DeleteConfirmButton
    const deleteBtn = wrapper.findComponent({ name: 'DeleteConfirmButton' })
    expect(deleteBtn.exists()).toBe(true)
    
    // Simula a confirmação da exclusão (evento 'confirm' emitido pelo DeleteConfirmButton)
    // Isso evita ter que lidar com a UI do Popover do Ant Design que é complexa em testes unitários
    await deleteBtn.vm.$emit('confirm')

    // Verifica se o evento foi emitido com o usuário correto
    expect(wrapper.emitted('delete-click')).toBeTruthy()
    expect(wrapper.emitted('delete-click')[0]).toEqual([user])
  })

  it('renderiza o slot expandido com UserExpandedCard', async () => {
    const wrapper = createWrapper()
    const store = useUsersCatalog()
    const user = mockUser(1)
    store.records = new Map([[1, user]])
    
    await wrapper.vm.$nextTick()

    // Expande o item
    const btn = wrapper.find('[aria-label="Expandir"]')
    expect(btn.exists()).toBe(true)
    await btn.trigger('click')

    // Verifica se o UserExpandedCard foi renderizado
    expect(wrapper.findComponent({ name: 'UserExpandedCard' }).exists()).toBe(true)

    // Verifica se as props estão corretas
    expect(wrapper.findComponent({ name: 'UserExpandedCard' }).props('user')).toEqual(user)
  })

  it('filtra usuários com base na busca', async () => {
    // Note: Since we mocked useFilteredPagedList to just return values, 
    // we can't test the actual filtering logic here unless we reimplement it in the mock.
    // However, the test intent was to verify useFilteredPagedList is called correctly.
    // But since we mocked it to pass-through, this test is slightly redundant for logic, 
    // but useful to check if "searchLive" prop is passed down if we were spying on it.
    
    // To test filtering logic properly, we should test useFilteredPagedList in isolation (which is likely done elsewhere).
    // Here we just verify integration.
    
    // Re-mock implementation for this specific test to verify arguments if needed, 
    // or skip it as we are testing ListUsers integration, not useFilteredPagedList logic.
    
    // For now, let's keep it simple and assume if the mock works, the component works.
    // The original test was asserting on the mock's arguments.
    
    const wrapper = createWrapper({ searchLive: 'João' })
    
    const { useFilteredPagedList } = await import('@common/lists/useFilteredPagedList')
    
    // Check if matchFn matches what we expect
    const matchFn = useFilteredPagedList.mock.calls[0][1].matchFn
    const joao = mockUser(1, { name: 'João Silva' })
    const maria = mockUser(2, { name: 'Maria Santos' })

    expect(matchFn(joao, 'João', 1)).toBe(true)
    expect(matchFn(maria, 'João', 1)).toBe(false)
  })
})
