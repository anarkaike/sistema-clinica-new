import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ListServices from '../ListServices.vue'
import { pinia } from '@/stores''
import { useServicesCatalog } from '@modules/services/catalog/services.store'

describe('ListServices', () => {
  it('renderiza nome e subtítulo #code • description', async () => {
    const store = useServicesCatalog(pinia)
    store.records.set(5, { id: 5, name: 'Consulta', code: 'CONS', description: 'Consulta clínica', business_id: 3 })
    const wrapper = mount(ListServices, { props: { businessId: 3, search: '', searchLive: '', page: 1, per_page: 10, filters: {} } })
    expect(wrapper.text()).toContain('Consulta')
    expect(wrapper.text()).toContain('#CONS • Consulta clínica')
  })
})

