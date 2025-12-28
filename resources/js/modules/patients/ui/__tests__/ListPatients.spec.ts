import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ListPatients from '../ListPatients.vue'
import { pinia } from '@/stores'
import { usePatientsCatalog } from '@modules/patients/catalog/patients.store'

vi.mock('../data/queries', () => ({
  useListPatients: vi.fn(() => ({ refetch: vi.fn() }))
}))

describe('ListPatients', () => {
  it('renderiza nome e subtítulo email • phone', async () => {
    const store = usePatientsCatalog(pinia)
    store.records.set(1, { id: 1, name: 'Carlos', email: 'c@ex.com', phone: '1111-2222', business_id: 7 })
    const wrapper = mount(ListPatients, { props: { businessId: 7, search: '', searchLive: '', page: 1, per_page: 10, filters: {} } })
    expect(wrapper.text()).toContain('Carlos')
    expect(wrapper.text()).toContain('c@ex.com • 1111-2222')
  })
})

