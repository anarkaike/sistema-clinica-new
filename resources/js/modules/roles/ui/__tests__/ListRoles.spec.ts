import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import ListRoles from '../ListRoles.vue'
import { pinia } from '@/stores''
import { useRolesCatalog } from '@modules/roles/catalog/roles.store'
vi.mock('@inertiajs/vue3', () => {
  return { router: { visit: vi.fn() } }
})
import { router } from '@inertiajs/vue3'

describe('ListRoles', () => {
  it('navigates to edit on button click', async () => {
    const store = useRolesCatalog(pinia)
    store.records.set(1, { id: 1, role_name: 'Admin', slug: 'admin' })
    const wrapper = mount(ListRoles, { props: { businessId: 0, search: '', searchLive: '', page: 1, per_page: 10, filters: {} } })
    const btn = wrapper.find('button')
    await btn.trigger('click')
    expect(router.visit).toHaveBeenCalledWith('/roles/1/edit')
  })
})
