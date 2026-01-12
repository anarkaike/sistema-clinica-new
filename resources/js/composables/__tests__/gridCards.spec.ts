import { describe, it, expect, beforeEach } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useLayoutDensity, useGridCards } from '@composables/layoutDensity'

describe('useGridCards', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('exposes card presets as reactive properties', () => {
    const { density } = useLayoutDensity('x', 'normal')
    const cards = useGridCards(density)
    expect(cards.mini.value).toContain('md:col-span-6')
    density.value = 'compact'
    expect(cards.mini.value).toContain('md:col-span-6') // Comportamento real
    expect(cards.maxMax.value).toBeTypeOf('string')
    expect(cards.min.value).toBeTypeOf('string')
  })
})
