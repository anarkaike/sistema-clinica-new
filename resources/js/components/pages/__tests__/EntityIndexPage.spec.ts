import { mount } from '@vue/test-utils'
import EntityIndexPage from '../EntityIndexPage.vue'

describe('EntityIndexPage', () => {
  it('renderiza cabeçalho, busca, lista e paginação', async () => {
    const onSyncNow = vi.fn()
    vi.useFakeTimers()
    const wrapper = mount(EntityIndexPage, {
      props: {
        title: 'Usuários',
        subtitle: 'Gestão de usuários',
        pages: 3,
        lastSyncLabel: 'há 2 min',
        lastSyncText: 'Última sincronização',
        syncing: false,
        onSyncNow,
        searchPlaceholder: 'Buscar usuários...',
        search: '',
        page: 1,
        pageSize: 10,
        filters: {},
      },
      slots: {
        default: ({ search, searchLive, page, per_page, filters }: any) => {
          return `<div class="list-proxy">${search}|${searchLive}|${page}|${per_page}</div>`
        },
        'header-actions': '<button class="header-action">Novo</button>',
        toolbar: '<div class="toolbar-slot">toolbar</div>',
      },
      global: {
        stubs: {
          AppShell: { template: '<div><slot /></div>' },
          Card: { template: '<div><slot /></div>' },
          PaginationBar: { template: '<div><slot name="extra" /></div>' },
          GlobalButton: { template: '<button class="sync-btn" @click="$emit(\'click\')"></button>' },
          Search: true,
        },
      },
    })

    expect(wrapper.find('.header-action').exists()).toBe(true)
    expect(wrapper.text()).toContain('Última sincronização')
    expect(wrapper.text()).toContain('há 2 min')

    const input = wrapper.find('input')
    await input.setValue('ana')
    vi.runAllTimers()
    const emits = wrapper.emitted('update:search')
    expect(emits?.[0]?.[0]).toBe('ana')

    await wrapper.find('.sync-btn').trigger('click')
    expect(onSyncNow).toHaveBeenCalled()
  })
})
