import { describe, it, expect, vi } from 'vitest'
import { ref, defineComponent } from 'vue'
import { mount } from '@vue/test-utils'
import { VueQueryPlugin } from '@tanstack/vue-query'
import { queryClient } from '@/app/bootstrap/queryClient''
import { useListServicePackages } from '../queries'
import * as api from '../api'
import { useServicePackagesCatalog } from '@modules/service_packages/catalog/service_packages.store'
import { pinia } from '@/stores''

describe('useListServicePackages', () => {
  it('returns placeholderData and then API results', async () => {
    const store = useServicePackagesCatalog(pinia)
    store.records.set(1, { id: 1, name: 'Pacote A', business_id: 1, total_price: 100, discount_amount: 0, is_active: true })
    store.records.set(2, { id: 2, name: 'Pacote B', business_id: 1, total_price: 200, discount_amount: 10, is_active: true })
    const businessId = 1
    const params = ref({ search: 'pacote', page: 1, per_page: 10, filters: {} })
    vi.spyOn(api, 'listServicePackages').mockResolvedValue({ service_packages: [{ id: 3, name: 'Pacote C', business_id: businessId }], meta: { total: 3, per_page: 10, current_page: 1 } })
    const Comp = defineComponent({ setup() { const q = useListServicePackages(businessId, params); return { q } }, template: '<div />' })
    const wrapper = mount(Comp, { global: { plugins: [[VueQueryPlugin, { queryClient }]] } })
    expect(wrapper.vm.q.data?.value?.ids.length).toBe(2)
    expect(wrapper.vm.q.data?.value?.rows[0].name).toContain('Pacote')
    await wrapper.vm.q.refetch()
    expect(wrapper.vm.q.data?.value?.ids.length).toBe(1)
    expect(wrapper.vm.q.data?.value?.rows[0].name).toContain('Pacote C')
  })
})
