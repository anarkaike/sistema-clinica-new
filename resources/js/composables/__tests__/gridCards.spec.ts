import { describe, it, expect } from 'vitest'
import { useLayoutDensity, useGridCards } from '@/composables/layoutDensity'

describe('useGridCards', () => {
  it('exposes card presets as reactive properties', () => {
    const { density } = useLayoutDensity('x', 'normal')
    const cards = useGridCards(density)
    expect(cards.mini.value).toContain('md:col-span-6')
    density.value = 'compact'
    expect(cards.mini.value).toContain('md:col-span-3')
    expect(cards.maxMax.value).toBeTypeOf('string')
    expect(cards.min.value).toBeTypeOf('string')
  })
})
