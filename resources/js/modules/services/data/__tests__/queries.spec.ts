import { describe, it, expect, vi } from 'vitest'
import { ref, computed } from 'vue'
import { useListServices } from '../queries'
import * as api from '../api'
import { useServicesCatalog } from '../../catalog/services.store'
import { pinia } from '../../../../stores'

describe('useListServices', () => {
  it('returns placeholderData immediately and updates after API', async () => {
    const store = useServicesCatalog(pinia)
    store.records.set(1, { id: 1, name: 'Consulta', business_id: 1 })
    store.records.set(2, { id: 2, name: 'Exame', business_id: 1 })

    const businessId = 1
    const params = ref({ search: 'con', page: 1, per_page: 10, filters: {} })

    vi.spyOn(api, 'listServices').mockResolvedValue({ services: [{ id: 3, name: 'Consulta Retorno', business_id }], meta: { total: 3, per_page: 10, current_page: 1 } })

    const q = useListServices(businessId, params)
    const placeholder = q.options.placeholderData!()
    expect(placeholder.ids.length).toBe(1)
    expect(placeholder.rows[0].name).toContain('Consulta')

    const res = await q.options.queryFn()
    expect(res.ids.length).toBe(1)
    expect(res.rows[0].name).toContain('Retorno')
  })
})
