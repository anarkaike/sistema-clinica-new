import { describe, it, expect } from 'vitest'
import { getVariantStyles, getSeriesColors } from '../theme'

describe('utils/theme', () => {
  it('getVariantStyles retorna mapa para variantes e trata purple como violet', () => {
    expect(getVariantStyles('purple')).toEqual(getVariantStyles('violet'))
    expect(getVariantStyles('blue')).toMatchObject({ text: '#2563eb' })
  })

  it('getSeriesColors retorna quantidade solicitada e ordem base', () => {
    const arr = getSeriesColors('blue', 4)
    expect(arr.length).toBe(4)
    expect(arr[0]).toBe(getVariantStyles('blue').bright)
  })
})
