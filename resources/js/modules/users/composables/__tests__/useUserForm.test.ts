import { describe, it, expect } from 'vitest'

// Test the normalizeForm function directly without Vue dependencies
describe('useUserForm - normalizeForm logic', () => {

  // Extract the normalizeForm logic for testing
  const normalizeForm = (data: any, businessId: number = 1) => {
    const normalized = {
      ...data,
      business_id: businessId || 0
    }

    // Sync is_active based on status
    if (normalized.status) {
      normalized.is_active = normalized.status === 'active'
    }

    // Extrai o primeiro nome para o campo name (usado para exibição curta/iniciais)
    // Sempre atualiza se tiver full_name, pois o name não é editável no form
    if (typeof normalized.full_name === 'string' && normalized.full_name.trim().length > 0) {
      const trimmed = normalized.full_name.trim()
      normalized.name = trimmed.split(/\s+/)[0]
    }

    if (normalized.phone === '') normalized.phone = null
    if (normalized.cpf === '') normalized.cpf = null

    // Only send password_confirmation if password is provided
    if (!normalized.password) {
      delete normalized.password_confirmation
    }

    return normalized
  }

  it('should remove password_confirmation when password is empty (new user)', () => {
    const input = {
      id: 0, // new user
      name: 'Test User',
      email: 'test@example.com',
      password: '', // empty password
      password_confirmation: '', // should be removed
      phone: '',
      cpf: ''
    }

    const result = normalizeForm(input)

    expect(result.password_confirmation).toBeUndefined()
    expect(result.password).toBe('')
  })

  it('should keep password_confirmation when password is provided', () => {
    const input = {
      id: 0, // new user
      name: 'Test User',
      email: 'test@example.com',
      password: 'password123',
      password_confirmation: 'password123',
      phone: '',
      cpf: ''
    }

    const result = normalizeForm(input)

    expect(result.password_confirmation).toBe('password123')
    expect(result.password).toBe('password123')
  })

  it('should keep password_confirmation when password is provided (editing user)', () => {
    const input = {
      id: 123, // existing user
      name: 'Test User',
      email: 'test@example.com',
      password: 'newpassword123',
      password_confirmation: 'newpassword123',
      phone: '',
      cpf: ''
    }

    const result = normalizeForm(input)

    expect(result.password_confirmation).toBe('newpassword123')
    expect(result.password).toBe('newpassword123')
  })

  it('should remove password_confirmation when password is null (editing user)', () => {
    const input = {
      id: 123, // existing user
      name: 'Test User',
      email: 'test@example.com',
      password: null,
      password_confirmation: '',
      phone: '',
      cpf: ''
    }

    const result = normalizeForm(input)

    expect(result.password_confirmation).toBeUndefined()
    expect(result.password).toBe(null)
  })

  it('should convert empty phone and cpf to null', () => {
    const input = {
      id: 0,
      name: 'Test User',
      email: 'test@example.com',
      phone: '',
      cpf: ''
    }

    const result = normalizeForm(input)

    expect(result.phone).toBe(null)
    expect(result.cpf).toBe(null)
  })

  it('should keep valid phone and cpf values', () => {
    const input = {
      id: 0,
      name: 'Test User',
      email: 'test@example.com',
      phone: '11999999999',
      cpf: '12345678901'
    }

    const result = normalizeForm(input)

    expect(result.phone).toBe('11999999999')
    expect(result.cpf).toBe('12345678901')
  })

  it('should extract first name from full_name', () => {
    const input = {
      id: 0,
      full_name: 'John Doe Smith',
      email: 'test@example.com'
    }

    const result = normalizeForm(input)

    expect(result.name).toBe('John')
  })

  it('should handle single name in full_name', () => {
    const input = {
      id: 0,
      full_name: 'Madonna',
      email: 'test@example.com'
    }

    const result = normalizeForm(input)

    expect(result.name).toBe('Madonna')
  })

  it('should handle empty full_name', () => {
    const input = {
      id: 0,
      full_name: '',
      email: 'test@example.com',
      name: undefined // name will be undefined since full_name is empty
    }

    const result = normalizeForm(input)

    expect(result.name).toBeUndefined()
  })

  it('should set is_active based on status', () => {
    const input = {
      id: 0,
      name: 'Test User',
      email: 'test@example.com',
      status: 'active'
    }

    const result = normalizeForm(input)

    expect(result.is_active).toBe(true)
  })

  it('should set is_active to false for inactive status', () => {
    const input = {
      id: 0,
      name: 'Test User',
      email: 'test@example.com',
      status: 'inactive'
    }

    const result = normalizeForm(input)

    expect(result.is_active).toBe(false)
  })

  it('should add business_id from parameter', () => {
    const input = {
      id: 0,
      name: 'Test User',
      email: 'test@example.com'
    }

    const result = normalizeForm(input, 42)

    expect(result.business_id).toBe(42)
  })
})
