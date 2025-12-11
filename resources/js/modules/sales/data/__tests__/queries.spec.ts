import { describe, it, expect, vi } from 'vitest'
import { ref, defineComponent } from 'vue'
import { mount } from '@vue/test-utils'
import { VueQueryPlugin } from '@tanstack/vue-query'
import { queryClient } from '../../../../app/bootstrap/queryClient'
import { useListSales } from '../queries'
import * as api from '../api'
import { useSalesCatalog } from '../../catalog/sales.store'
import { pinia } from '../../../../stores'

describe('useListSales', () => {
  it('retorna placeholderData e depois resultados da API', async () => {
    const store = useSalesCatalog(pinia)
    store.records.set(1, { id: 1, business_id: 1, total_amount: 100, discount_amount: 0, final_amount: 100, status: 'paid' } as any)
    const businessId = 1
    const params = ref({ search: 'paid', page: 1, per_page: 10, filters: {} })
    vi.spyOn(api, 'listSales').mockResolvedValue({ sales: [{ id: 2, business_id: businessId, total_amount: 200, discount_amount: 10, final_amount: 190, status: 'paid' }], meta: { total: 2, per_page: 10, current_page: 1 } } as any)
    const Comp = defineComponent({ setup() { const q = useListSales(businessId, params); return { q } }, template: '<div />' })
    const wrapper = mount(Comp, { global: { plugins: [[VueQueryPlugin, { queryClient }]] } })
    expect(wrapper.vm.q.data?.value?.ids.length).toBe(1)
    expect(wrapper.vm.q.data?.value?.rows[0].status).toContain('paid')
    await wrapper.vm.q.refetch()
    expect(wrapper.vm.q.data?.value?.ids.length).toBe(1)
    expect(wrapper.vm.q.data?.value?.rows[0].final_amount).toBe(190)
  })
})

