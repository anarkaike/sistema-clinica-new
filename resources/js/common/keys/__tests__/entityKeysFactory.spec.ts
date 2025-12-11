import { describe, it, expect } from 'vitest'
import { createEntityKeys, keyToString } from '../../../utils/keys'

describe('createEntityKeys', () => {
  const keys = createEntityKeys('services')
  it('gera keys de indexes', () => {
    const k = keys.indexes(10, { search: 'a', filters: { status: 1 } })
    expect(keyToString(k)).toContain('"services"')
    expect(keyToString(k)).toContain('"indexes"')
  })
  it('gera keys de record', () => {
    const k = keys.record(10, 5)
    expect(keyToString(k)).toContain('"records"')
    expect(keyToString(k)).toContain('5')
  })
  it('mantém alias list/byId', () => {
    const l = keys.list(10, { page: 1 })
    const i = keys.indexes(10, { page: 1 })
    expect(keyToString(l)).toEqual(keyToString(i))
    const b = keys.byId(10, 3)
    const r = keys.record(10, 3)
    expect(keyToString(b)).toEqual(keyToString(r))
  })
  it('gera summary com normalização de filtros', () => {
    const s = keys.summary(10, { search: '', filters: {} })
    expect(keyToString(s)).toContain('"summary"')
  })
})

