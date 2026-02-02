import { describe, it, expect } from 'vitest'
import { CreateUserInputFrontend } from './validation'

describe('User Validation', () => {
  const baseData = {
    business_id: 1,
    name: 'Test',
    email: 'test@example.com',
    password: 'password123',
    password_confirmation: 'password123',
    full_name: 'Test User',
    role_id: 1,
    status: 'active'
  }

  it('validates work schedules correctly (happy path)', () => {
    const validResult = CreateUserInputFrontend.safeParse({
      ...baseData,
      work_schedules: [
        { day_of_week: 1, period_type: 'morning', start_time: '08:00', end_time: '12:00' },
        { day_of_week: 1, period_type: 'afternoon', start_time: '13:00', end_time: '17:00' },
        { day_of_week: 2, period_type: 'morning', start_time: '08:00', end_time: '12:00' }
      ]
    })
    expect(validResult.success).toBe(true)
  })

  it('fails when start_time >= end_time', () => {
    const result = CreateUserInputFrontend.safeParse({
      ...baseData,
      work_schedules: [
        { day_of_week: 1, period_type: 'morning', start_time: '12:00', end_time: '08:00' }
      ]
    })
    expect(result.success).toBe(false)
    if (!result.success) {
      const error = result.error.errors.find(e => e.path.includes('end_time'))
      expect(error).toBeDefined()
      expect(error?.message).toBe('O horário final deve ser maior que o inicial')
    }
  })

  it('fails when schedules overlap on the same day', () => {
    const result = CreateUserInputFrontend.safeParse({
      ...baseData,
      work_schedules: [
        { day_of_week: 1, period_type: 'morning', start_time: '08:00', end_time: '12:00' },
        { day_of_week: 1, period_type: 'midday', start_time: '11:00', end_time: '13:00' }
      ]
    })
    expect(result.success).toBe(false)
    if (!result.success) {
      const error = result.error.errors.find(e => e.message === 'Conflito de horário')
      expect(error).toBeDefined()
      // Path should point to the second item (index 1) start_time
      expect(error?.path).toContain(1)
      expect(error?.path).toContain('start_time')
    }
  })

  it('allows overlaps on different days', () => {
    const result = CreateUserInputFrontend.safeParse({
      ...baseData,
      work_schedules: [
        { day_of_week: 1, period_type: 'morning', start_time: '08:00', end_time: '12:00' },
        { day_of_week: 2, period_type: 'morning', start_time: '11:00', end_time: '13:00' }
      ]
    })
    expect(result.success).toBe(true)
  })
})
