import { describe, it, expect } from 'vitest'
import { useMarketVerticalsCatalog } from '../market_verticals.store'
import { pinia } from '../../../../stores'

describe('market_verticals catalog hydrate', () => {
  it('carrega dados persistidos de localStorage', async () => {
    const payload = {
      records: [
        { id: 7, business_id: 1, key: 'med', name: 'Médico' }
      ],
      order: [7],
      indexes: [],
      summaries: []
    }
    localStorage.setItem('market_verticals', JSON.stringify(payload))

    const store = useMarketVerticalsCatalog(pinia)
    expect(store.hydrated).toBe(false)
    await store.hydrate()
    expect(store.hydrated).toBe(true)
    expect(store.records.get(7)?.name).toBe('Médico')
    expect(store.order[0]).toBe(7)
  })
})

