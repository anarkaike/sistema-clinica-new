import { describe, it, expect } from 'vitest'
import { CreateUserInputFrontend, UpdateUserInputFrontend } from '../validation'

describe('User Validation Rules', () => {
  describe('CreateUserInputFrontend', () => {
    it('should require password and password_confirmation', () => {
      const result = CreateUserInputFrontend.safeParse({
        name: 'Test User',
        email: 'test@example.com',
        business_id: 1,
        // missing passwords
      })
      expect(result.success).toBe(false)
      if (!result.success) {
        const errors = result.error.flatten().fieldErrors
        expect(errors.password).toContain('Senha obrigatória')
        expect(errors.password_confirmation).toContain('Confirmação de senha obrigatória')
      }
    })

    it('should fail if passwords do not match', () => {
      const result = CreateUserInputFrontend.safeParse({
        name: 'Test User',
        full_name: 'Test User Full',
        email: 'test@example.com',
        business_id: 1,
        password: 'password123',
        password_confirmation: 'password456',
        role_id: 1
      })
      expect(result.success).toBe(false)
      if (!result.success) {
        const errors = result.error.flatten().fieldErrors
        expect(errors.password_confirmation).toBeDefined()
        expect(errors.password_confirmation?.[0]).toContain('As senhas não coincidem')
      }
    })

    it('should pass if passwords match', () => {
      const result = CreateUserInputFrontend.safeParse({
        name: 'Test User',
        full_name: 'Test User Full',
        email: 'test@example.com',
        business_id: 1,
        password: 'password123',
        password_confirmation: 'password123',
        role_id: 1
      })
      expect(result.success).toBe(true)
    })

    it('should fail if password is too short', () => {
      const result = CreateUserInputFrontend.safeParse({
        name: 'Test User',
        email: 'test@example.com',
        business_id: 1,
        password: '123',
        password_confirmation: '123',
        role_id: 1
      })
      expect(result.success).toBe(false)
      if (!result.success) {
        const errors = result.error.flatten().fieldErrors
        expect(errors.password?.[0]).toContain('mínimo 8 caracteres')
      }
    })

    it('should fail if password_confirmation is empty string', () => {
      const result = CreateUserInputFrontend.safeParse({
        name: 'Test User',
        email: 'test@example.com',
        business_id: 1,
        password: 'password123',
        password_confirmation: '',
        role_id: 1
      })
      expect(result.success).toBe(false)
      if (!result.success) {
        const errors = result.error.flatten().fieldErrors
        // "Confirmação de senha deve ter no mínimo 8 caracteres"
        expect(errors.password_confirmation?.[0]).toContain('mínimo 8 caracteres')
      }
    })
  })

  describe('UpdateUserInputFrontend', () => {
    it('accepts a partial update without requiring creation-only fields', () => {
      expect(UpdateUserInputFrontend.safeParse({ name: 'Updated User' }).success).toBe(true)
    })

    it('should allow empty passwords (not updating)', () => {
      const result = UpdateUserInputFrontend.safeParse({
        name: 'Test User',
        full_name: 'Test User Full',
        email: 'test@example.com',
        business_id: 1,
        role_id: 1
      })
      expect(result.success).toBe(true)
    })

    it('should fail if only password is provided', () => {
      // If password is provided, password_confirmation is NOT strictly required by schema definition 
      // unless refined?
      // Let's check logic:
      // .superRefine((data, ctx) => { if (data.password || data.password_confirmation) { passwordMatchRefinement(data, ctx) } })

      const result = UpdateUserInputFrontend.safeParse({
        name: 'Test User',
        full_name: 'Test User Full',
        email: 'test@example.com',
        business_id: 1,
        password: 'password123',
        role_id: 1
      })
      // Mismatch because confirmation is undefined
      expect(result.success).toBe(false)
      if (!result.success) {
        const errors = result.error.flatten().fieldErrors
        expect(errors.password_confirmation).toBeDefined()
        expect(errors.password_confirmation?.[0]).toContain('As senhas não coincidem')
      }
    })
  })
})
