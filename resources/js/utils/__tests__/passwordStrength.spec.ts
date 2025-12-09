import { describe, it, expect } from 'vitest'
import { getPasswordScore, getStrengthPercent, getStrengthColor } from '../../utils/passwordStrength'

describe('passwordStrength utils', () => {
  it('calcula score com critérios comuns', () => {
    expect(getPasswordScore('')).toBe(0)
    expect(getPasswordScore('abc')).toBe(1)
    expect(getPasswordScore('abcdefgH')).toBe(3)
    expect(getPasswordScore('Abcdef12')).toBe(4)
    expect(getPasswordScore('Abcdef12!')).toBe(5)
  })

  it('percentual e cor coerentes com score', () => {
    expect(getStrengthPercent(0)).toBe(0)
    expect(getStrengthPercent(5)).toBe(100)
    expect(getStrengthColor(0)).toBe('bg-red-500')
    expect(getStrengthColor(2)).toBe('bg-yellow-500')
    expect(getStrengthColor(3)).toBe('bg-green-500')
    expect(getStrengthColor(4)).toBe('bg-blue-500')
  })
})
