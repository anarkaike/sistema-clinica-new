import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ListUsers from '../ListUsers.vue'
import { pinia } from '@/stores''
import { useUsersCatalog } from '@modules/users/catalog/users.store'

describe('ListUsers', () => {
  it('renderiza nome e subtítulo formatado', async () => {
    const store = useUsersCatalog(pinia)
    // ⚠️ NOTA: users NÃO têm business_id diretamente - use membership
    store.records.set(1, { 
      id: 1, 
      name: 'Ana Silva', 
      role: 'Operador', 
      email: 'ana@ex.com', 
      phone: '9999-0000',
      membership: { membership_id: 1, business_id: 1, role_id: 1, role: { id: 1, role_name: 'Operador', slug: 'operador' } }
    })
    const wrapper = mount(ListUsers, { props: { businessId: 1, search: '', searchLive: '', page: 1, per_page: 10, filters: {} } })
    expect(wrapper.text()).toContain('Ana Silva')
    expect(wrapper.text()).toContain('Operador • ana@ex.com • 9999-0000')
  })
})

