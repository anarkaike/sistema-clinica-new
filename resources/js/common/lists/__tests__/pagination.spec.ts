import { describe, it, expect } from 'vitest'
import { computePages } from '../pagination'

describe('computePages', () => {
  it('returns at least 1 page', () => {
    expect(computePages(0, 10)).toBe(1)
  })

  it('uses ceil(total/pageSize)', () => {
    expect(computePages(30, 5)).toBe(6)
    expect(computePages(30, 10)).toBe(3)
    expect(computePages(31, 10)).toBe(4)
  })
})
