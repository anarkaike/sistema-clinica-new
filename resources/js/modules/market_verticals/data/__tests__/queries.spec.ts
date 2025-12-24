import { describe, it, expect, vi } from 'vitest'
import { ref, defineComponent } from 'vue'
import { mount } from '@vue/test-utils'
import { VueQueryPlugin } from '@tanstack/vue-query'
import { queryClient } from '@/app/bootstrap/queryClient''
import { useListMarketVerticals } from '../queries'
import * as api from '../api'
import { useMarketVerticalsCatalog } from '@modules/market_verticals/catalog/market_verticals.store'
import { pinia } from '@/stores''

describe('useListMarketVerticals', () => {
  it('retorna placeholderData imediato e atualiza após API', async () => {
    const store = useMarketVerticalsCatalog(pinia)
    store.records.set(1, { id: 1, name: 'Saúde', key: 'health', business_id: 1 })
    store.records.set(2, { id: 2, name: 'Educação', key: 'edu', business_id: 1 })

    const businessId = 1
    const params = ref({ search: 'saú', page: 1, per_page: 10, filters: {} })

    vi.spyOn(api, 'listMarketVerticals').mockResolvedValue({ market_verticals: [{ id: 3, name: 'Saúde Avançada', key: 'health-adv', business_id: businessId }], meta: { total: 3, per_page: 10, current_page: 1 } })

    const Comp = defineComponent({
      setup() {
        const q = useListMarketVerticals(businessId, params)
        return { q }
      },
      template: '<div />'
    })
    const wrapper = mount(Comp, { global: { plugins: [[VueQueryPlugin, { queryClient }]] } })
    expect(wrapper.vm.q.data?.value?.ids.length).toBe(1)
    expect(wrapper.vm.q.data?.value?.rows[0].name).toContain('Saúde')

    await wrapper.vm.q.refetch()
    expect(wrapper.vm.q.data?.value?.ids.length).toBe(1)
    expect(wrapper.vm.q.data?.value?.rows[0].name).toContain('Avançada')
  })
})

