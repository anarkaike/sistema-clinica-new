import { describe, it, expect } from 'vitest'
import { hexToRgba, lightenHex, darkenHex, saturateHex, desaturateHex } from '../../utils/color'

describe('color utils', () => {
  it('hexToRgba converte corretamente', () => {
    expect(hexToRgba('#000000', 0.5)).toBe('rgba(0, 0, 0, 0.5)')
    expect(hexToRgba('#ffffff', 1)).toBe('rgba(255, 255, 255, 1)')
  })

  it('lighten e darken retornam hex válidos', () => {
    const l = lightenHex('#123456', 0.2)
    const d = darkenHex('#123456', 0.2)
    expect(l.startsWith('#')).toBe(true)
    expect(d.startsWith('#')).toBe(true)
    expect(l.length).toBe(7)
    expect(d.length).toBe(7)
  })

  it('saturate e desaturate mantêm formato hex', () => {
    const s = saturateHex('#888888', 0.3)
    const ds = desaturateHex('#336699', 0.3)
    expect(s.startsWith('#')).toBe(true)
    expect(ds.startsWith('#')).toBe(true)
  })
})

