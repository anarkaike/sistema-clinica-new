import { describe, it, expect, vi } from 'vitest'
import { ref, defineComponent } from 'vue'
import { mount } from '@vue/test-utils'
import { VueQueryPlugin } from '@tanstack/vue-query'
import { queryClient } from '../../../../app/bootstrap/queryClient'
import { useListPatients } from '../queries'
import * as api from '../api'
import { usePatientsCatalog } from '../../catalog/patients.store'
import { pinia } from '../../../../stores'

describe('useListPatients', () => {
  it('returns placeholderData and then API results', async () => {
    const store = usePatientsCatalog(pinia)
    store.records.set(1, { id: 1, name: 'Ana', email: 'ana@a.com', phone: '123', user_id: 10 })
    store.records.set(2, { id: 2, name: 'Bruno', email: 'bruno@b.com', phone: '456', user_id: 11 })
    const businessId = 1
    const params = ref({ search: 'ana', page: 1, per_page: 10, filters: {} })
    vi.spyOn(api, 'listPatients').mockResolvedValue({ patients: [{ id: 3, name: 'Carla', user_id: 12 }], meta: { total: 3, per_page: 10, current_page: 1 } })
    const Comp = defineComponent({ setup() { const q = useListPatients(businessId, params); return { q } }, template: '<div />' })
    const wrapper = mount(Comp, { global: { plugins: [[VueQueryPlugin, { queryClient }]] } })
    expect(wrapper.vm.q.data?.value?.ids.length).toBe(1)
    expect(wrapper.vm.q.data?.value?.rows[0].name).toContain('Ana')
    await wrapper.vm.q.refetch()
    expect(wrapper.vm.q.data?.value?.ids.length).toBe(1)
    expect(wrapper.vm.q.data?.value?.rows[0].name).toContain('Carla')
  })
})
