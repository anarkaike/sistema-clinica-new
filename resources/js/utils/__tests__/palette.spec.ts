import { describe, it, expect } from 'vitest'
import { resolveToken } from '../palette'
import { darkenHex } from '../color'

describe('resolveToken', () => {
  it('solido azul: bg/text/border/hover', () => {
    const mode = 'light'
    const opts = { variant: 'blue', appearance: 'solid' }
    expect(resolveToken('btn.bg', opts, mode)).toBe('#2563eb')
    expect(resolveToken('btn.text', opts, mode)).toBe('#ffffff')
    expect(resolveToken('btn.border', opts, mode)).toBe(darkenHex('#2563eb', 0.08))
    expect(resolveToken('btn.hover', opts, mode)).toBe('#1d4ed8')
  })

  it('soft azul: bg/text/border/hover', () => {
    const mode = 'light'
    const opts = { variant: 'blue', appearance: 'soft' }
    expect(resolveToken('btn.bg', opts, mode)).toBe('#dbeafe')
    expect(resolveToken('btn.text', opts, mode)).toBe('#2563eb')
    expect(resolveToken('btn.border', opts, mode)).toBe(darkenHex('#dbeafe', 0.1))
  })

  it('outline azul: bg/text/border/hover', () => {
    const mode = 'light'
    const opts = { variant: 'blue', appearance: 'outline' }
    expect(resolveToken('btn.bg', opts, mode)).toBe('transparent')
    expect(resolveToken('btn.text', opts, mode)).toBe('#2563eb')
    expect(resolveToken('btn.border', opts, mode)).toBe('#2563eb')
  })
})

