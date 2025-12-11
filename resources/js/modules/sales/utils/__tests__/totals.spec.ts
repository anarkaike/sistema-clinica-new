import { describe, it, expect } from 'vitest'
import { computeItemsTotal, computePaymentsTotal, computeFinalAmount, computeBalance } from '../totals'

describe('sales totals utils', () => {
  it('computes items total from total_price when present', () => {
    const items = [
      { total_price: 100 },
      { total_price: 50.5 }
    ]
    expect(computeItemsTotal(items)).toBeCloseTo(150.5)
  })

  it('computes items total from quantity and unit_price when total_price missing', () => {
    const items = [
      { quantity: 2, unit_price: 25 }, // 50
      { quantity: 3, unit_price: 10.5 } // 31.5
    ]
    expect(computeItemsTotal(items)).toBeCloseTo(81.5)
  })

  it('computes payments total', () => {
    const tx = [
      { amount: 60 },
      { amount: 40.25 }
    ]
    expect(computePaymentsTotal(tx)).toBeCloseTo(100.25)
  })

  it('computes final amount with discount', () => {
    expect(computeFinalAmount(200, 25.5)).toBeCloseTo(174.5)
  })

  it('computes balance (final - payments)', () => {
    expect(computeBalance(174.5, 100.25)).toBeCloseTo(74.25)
  })
})

