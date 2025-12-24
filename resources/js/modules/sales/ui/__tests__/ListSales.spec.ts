import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ListSales from '../ListSales.vue'
import { pinia } from '@/stores''
import { useSalesCatalog } from '@modules/sales/catalog/sales.store'

describe('ListSales', () => {
  it('renderiza status e subtítulo com valores', async () => {
    const store = useSalesCatalog(pinia)
    store.records.set(5, { id: 5, business_id: 3, status: 'paid', total_amount: 120, discount_amount: 20, final_amount: 100, notes: 'PIX' } as any)
    const wrapper = mount(ListSales, { props: { businessId: 3, search: '', searchLive: '', page: 1, per_page: 10, filters: {} } })
    expect(wrapper.text()).toContain('Status: paid')
    expect(wrapper.text()).toContain('R$ 100')
    expect(wrapper.text()).toContain('PIX')
  })
})

