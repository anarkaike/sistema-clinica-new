import { mount } from '@vue/test-utils'
import IndexPage from '../Index.vue'
import PageHeader from '@components/layout/PageHeader.vue'
import CreateUpdateButton from '@components/ui/buttons/CreateUpdateButton.vue'

describe('Users Index Page', () => {
  it('renderiza PageHeader com botão global Novo Usuário', () => {
    const wrapper = mount(IndexPage, {
      global: {
        stubs: {
          AppShell: { template: '<div><slot /></div>' },
          Card: { template: '<div><slot /></div>' },
          Badge: { template: '<div><slot /></div>' },
          Pagination: { template: '<div></div>' },
          PaginationBar: { template: '<div></div>' },
          Search: true,
          Mail: true,
          Phone: true,
          Send: true,
          Eye: true,
          Edit: true,
          Trash2: true,
          Filter: true,
          Plus: true,
          ChevronUp: true,
        },
      },
    })

    expect(wrapper.findComponent(PageHeader).exists()).toBe(true)
    const btn = wrapper.findComponent(CreateUpdateButton)
    expect(btn.exists()).toBe(true)
    expect(btn.props('label')).toBe('Novo Usuário')
  })
})
