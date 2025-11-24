import { describe, it, expect } from 'vitest'
import { getPasswordScore, getStrengthPercent, getStrengthColor } from '../passwordStrength'

describe('passwordStrength util', () => {
  it('scores empty and short passwords', () => {
    expect(getPasswordScore('')).toBe(0)
    expect(getPasswordScore('abc')).toBe(1)
  })

  it('scores with character variety', () => {
    expect(getPasswordScore('abcdefgh')).toBe(2)
    expect(getPasswordScore('Abcdefgh')).toBe(3)
    expect(getPasswordScore('Abcd1234')).toBe(4)
    expect(getPasswordScore('Abcd1234!')).toBe(5)
  })

  it('maps to percent and color', () => {
    expect(getStrengthPercent(0)).toBe(0)
    expect(getStrengthPercent(5)).toBe(100)
    expect(getStrengthColor(1)).toBe('bg-red-500')
    expect(getStrengthColor(2)).toBe('bg-yellow-500')
    expect(getStrengthColor(3)).toBe('bg-green-500')
    expect(getStrengthColor(4)).toBe('bg-blue-500')
    expect(getStrengthColor(5)).toBe('bg-blue-500')
  })
})