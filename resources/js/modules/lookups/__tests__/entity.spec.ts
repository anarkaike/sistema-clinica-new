import { describe, it, expect, vi } from 'vitest'
import * as api from '../data/api'
import { getEntityFieldOptions } from '../entity'

vi.mock('@/i18n', () => ({
  i18n: { global: { t: vi.fn((key) => key) } }
}))

describe('lookups entity mapping', () => {
  it('maps users.status to user_status type and returns options', async () => {
    vi.spyOn(api, 'getLookupsByType').mockResolvedValue([
      { lookup_id: 1, type: 'user_status', value: 'active', label: 'Ativo', display_order: 1, is_active: true },
      { lookup_id: 2, type: 'user_status', value: 'inactive', label: 'Inativo', display_order: 2, is_active: true }
    ] as any)
    const opts = await getEntityFieldOptions('users', 'status', 'value')
    expect(opts[0].value).toBe('active')
    expect(opts[0].label).toBe('Ativo')
  })
})
