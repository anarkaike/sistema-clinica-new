import { describe, it, expect, beforeEach, vi } from 'vitest'
import * as entity from '@modules/lookups/entity'
import { getServiceStatusOptions } from '../lookups'

describe('services lookups', () => {
  beforeEach(() => { vi.resetAllMocks() })
  it('getServiceStatusOptions usa entidade services e campo status para buscar lookups filtrados', async () => {
    vi.spyOn(entity, 'getEntityFieldOptions').mockResolvedValue([
      { id: 10, value: 'active', label: 'Ativo' },
      { id: 11, value: 'inactive', label: 'Inativo' }
    ] as any)
    const opts = await getServiceStatusOptions('value')
    expect(entity.getEntityFieldOptions).toHaveBeenCalledWith('services', 'status', 'value')
    expect(opts[0].value).toBe('active')
    expect(opts[0].label).toBe('Ativo')
  })
})
