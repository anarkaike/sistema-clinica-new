import { describe, it, expect } from 'vitest'
import { serviceMatches, scopeByBusiness } from '../filter'

describe('services filter utils', () => {
  const s = { name: 'Consulta Geral', code: 'CONS', description: 'Atendimento básico', business_id: 1 }

  it('matches by name/code/description', () => {
    expect(serviceMatches(s, 'cons')).toBe(true)
    expect(serviceMatches(s, 'geral')).toBe(true)
    expect(serviceMatches(s, 'basico')).toBe(true)
    expect(serviceMatches(s, 'zzz')).toBe(false)
  })

  it('scopes by business', () => {
    const items = [s, { ...s, business_id: 2 }, { ...s, business_id: null }]
    const scoped = scopeByBusiness(items, 1)
    expect(scoped.every(x => x.business_id == null || x.business_id === 1)).toBe(true)
  })
})
