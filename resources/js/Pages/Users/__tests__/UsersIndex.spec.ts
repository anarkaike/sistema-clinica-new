import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import UsersIndex from '../Index.vue'
import CreateUpdateButton from '../../../components/ui/buttons/CreateUpdateButton.vue'

describe('Users/Index', () => {
  it('exibe título e botão novo usuário', () => {
    const wrapper = mount(UsersIndex, {
      global: {
        stubs: {
          AppShell: { template: '<div><slot /></div>' },
          Card: { template: '<div><slot /></div>' },
          Badge: { template: '<span><slot /></span>' },
          Pagination: { template: '<div />' },
          Search: { template: '<i />' },
          Filter: { template: '<i />' },
          Mail: { template: '<i />' },
          Phone: { template: '<i />' },
          Send: { template: '<i />' },
          Eye: { template: '<i />' },
          Edit: { template: '<i />' },
          Trash2: { template: '<i />' },
        }
      }
    })
    expect(wrapper.text()).toContain('Usuários')
    const btn = wrapper.findComponent(CreateUpdateButton)
    expect(btn.exists()).toBe(true)
    expect(btn.props('label')).toBe('Novo Usuário')
  })
})
