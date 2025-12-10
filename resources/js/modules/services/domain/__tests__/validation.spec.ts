import { describe, it, expect } from 'vitest'
import { ServiceSchema, CreateServiceInput, UpdateServiceInput } from '../validation'

describe('services validation', () => {
  it('ServiceSchema accepts valid entity', () => {
    const parsed = ServiceSchema.parse({ id: 1, business_id: 1, name: 'Consulta', duration_minutes: 30, price: 100, is_active: true })
    expect(parsed.id).toBe(1)
  })

  it('CreateServiceInput validates required fields', () => {
    const data = { business_id: 1, name: 'Exame', duration_minutes: 45, price: 80, is_active: true }
    const parsed = CreateServiceInput.parse(data)
    expect(parsed.name).toBe('Exame')
  })

  it('UpdateServiceInput allows partial updates', () => {
    const parsed = UpdateServiceInput.parse({ name: 'Novo nome' })
    expect(parsed.name).toBe('Novo nome')
  })
})
