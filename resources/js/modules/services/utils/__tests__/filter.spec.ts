import { describe, it, expect } from 'vitest'
import { serviceMatches, scopeByBusiness, transformServiceFilters, applyServiceFilters } from '../filter'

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

  describe('transformServiceFilters', () => {
    it('mapeia status active para is_active true', () => {
      const filters = { status: 'active' }
      const transformed = transformServiceFilters(filters)
      expect(transformed.is_active).toBe(true)
      expect(transformed.status).toBeUndefined()
    })

    it('mapeia status inactive para is_active false', () => {
      const filters = { status: 'inactive' }
      const transformed = transformServiceFilters(filters)
      expect(transformed.is_active).toBe(false)
      expect(transformed.status).toBeUndefined()
    })

    it('preserva outros filtros', () => {
      const filters = { status: 'active', other: 'value' }
      const transformed = transformServiceFilters(filters)
      expect(transformed.is_active).toBe(true)
      expect(transformed.other).toBe('value')
    })

    it('não modifica quando status não está presente', () => {
      const filters = { other: 'value' }
      const transformed = transformServiceFilters(filters)
      expect(transformed).toEqual(filters)
    })
  })

  describe('applyServiceFilters', () => {
    const services = [
      { id: 1, name: 'Service 1', is_active: true },
      { id: 2, name: 'Service 2', is_active: false },
      { id: 3, name: 'Service 3', is_active: true }
    ]

    it('filtra por status active', () => {
      const filtered = applyServiceFilters(services, { status: 'active' })
      expect(filtered).toHaveLength(2)
      expect(filtered.every(s => s.is_active === true)).toBe(true)
    })

    it('filtra por status inactive', () => {
      const filtered = applyServiceFilters(services, { status: 'inactive' })
      expect(filtered).toHaveLength(1)
      expect(filtered.every(s => s.is_active === false)).toBe(true)
    })

    it('retorna todos quando não há filtro de status', () => {
      const filtered = applyServiceFilters(services, {})
      expect(filtered).toHaveLength(3)
    })
  })
})
