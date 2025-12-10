import { describe, it, expect, vi } from 'vitest'
import { ref, defineComponent } from 'vue'
import { mount } from '@vue/test-utils'
import { VueQueryPlugin } from '@tanstack/vue-query'
import { queryClient } from '../../../../app/bootstrap/queryClient'
import { useListRoles } from '../queries'
import * as api from '../api'
import { useRolesCatalog } from '../../catalog/roles.store'
import { pinia } from '../../../../stores'

describe('useListRoles', () => {
  it('returns placeholderData and then API results', async () => {
    const store = useRolesCatalog(pinia)
    store.records.set(1, { id: 1, role_name: 'Admin', slug: 'admin' })
    store.records.set(2, { id: 2, role_name: 'User', slug: 'user' })
    const businessId = 1
    const params = ref({ search: 'adm', page: 1, per_page: 10, filters: {} })
    vi.spyOn(api, 'listRoles').mockResolvedValue({ roles: [{ id: 3, role_name: 'Admin2', slug: 'admin2' }], meta: { total: 3, per_page: 10, current_page: 1 } })
    const Comp = defineComponent({ setup() { const q = useListRoles(businessId, params); return { q } }, template: '<div />' })
    const wrapper = mount(Comp, { global: { plugins: [[VueQueryPlugin, { queryClient }]] } })
    expect(wrapper.vm.q.data?.value?.ids.length).toBe(1)
    expect(wrapper.vm.q.data?.value?.rows[0].role_name).toContain('Admin')
    await wrapper.vm.q.refetch()
    expect(wrapper.vm.q.data?.value?.ids.length).toBe(1)
    expect(wrapper.vm.q.data?.value?.rows[0].role_name).toContain('Admin2')
  })
})
