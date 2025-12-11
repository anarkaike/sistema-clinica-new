import { describe, it, expect, vi } from 'vitest'
import { ref, defineComponent } from 'vue'
import { mount } from '@vue/test-utils'
import { VueQueryPlugin } from '@tanstack/vue-query'
import { queryClient } from '../../../../app/bootstrap/queryClient'
import { useListTransactions } from '../queries'
import * as api from '../api'
import { useTransactionsCatalog } from '../../catalog/transactions.store'
import { pinia } from '../../../../stores'

describe('useListTransactions', () => {
  it('retorna placeholder e depois API', async () => {
    const store = useTransactionsCatalog(pinia)
    store.records.set(1, { id: 1, business_id: 1, sale_id: 7, amount: 100, payment_method: 'pix', status: 'paid' } as any)
    const businessId = 1
    const params = ref({ search: '', page: 1, per_page: 10, filters: { sale_id: 7 } })
    vi.spyOn(api, 'listTransactions').mockResolvedValue({ transactions: [{ id: 2, business_id: businessId, sale_id: 7, amount: 50, payment_method: 'card', status: 'paid' }], meta: { total: 2, per_page: 10, current_page: 1 } } as any)
    const Comp = defineComponent({ setup() { const q = useListTransactions(businessId, params); return { q } }, template: '<div />' })
    const wrapper = mount(Comp, { global: { plugins: [[VueQueryPlugin, { queryClient }]] } })
    expect(wrapper.vm.q.data?.value?.ids.length).toBe(1)
    await wrapper.vm.q.refetch()
    expect(wrapper.vm.q.data?.value?.ids.length).toBe(1)
    expect(wrapper.vm.q.data?.value?.rows[0].amount).toBe(50)
  })
})

