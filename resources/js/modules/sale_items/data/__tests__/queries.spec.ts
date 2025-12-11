import { describe, it, expect, vi } from 'vitest'
import { ref, defineComponent } from 'vue'
import { mount } from '@vue/test-utils'
import { VueQueryPlugin } from '@tanstack/vue-query'
import { queryClient } from '../../../../app/bootstrap/queryClient'
import { useListSaleItems } from '../queries'
import * as api from '../api'
import { useSaleItemsCatalog } from '../../catalog/sale_items.store'
import { pinia } from '../../../../stores'

describe('useListSaleItems', () => {
  it('retorna placeholder e depois API', async () => {
    const store = useSaleItemsCatalog(pinia)
    store.records.set(1, { id: 1, business_id: 1, sale_id: 7, quantity: 1, unit_price: 100, total_price: 100 } as any)
    const businessId = 1
    const params = ref({ search: '', page: 1, per_page: 10, filters: { sale_id: 7 } })
    vi.spyOn(api, 'listSaleItems').mockResolvedValue({ sale_items: [{ id: 2, business_id: businessId, sale_id: 7, quantity: 2, unit_price: 50, total_price: 100 }], meta: { total: 2, per_page: 10, current_page: 1 } } as any)
    const Comp = defineComponent({ setup() { const q = useListSaleItems(businessId, params); return { q } }, template: '<div />' })
    const wrapper = mount(Comp, { global: { plugins: [[VueQueryPlugin, { queryClient }]] } })
    expect(wrapper.vm.q.data?.value?.ids.length).toBe(1)
    await wrapper.vm.q.refetch()
    expect(wrapper.vm.q.data?.value?.ids.length).toBe(1)
    expect(wrapper.vm.q.data?.value?.rows[0].quantity).toBe(2)
  })
})

