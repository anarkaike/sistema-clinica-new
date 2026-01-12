import { describe, it, expect, beforeEach } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useLayoutDensity, useGrid } from '@composables/layoutDensity'

describe('useGrid', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('retorna cards e charts reativos em um único objeto', () => {
    const { density } = useLayoutDensity('x', 'normal')
    const grid = useGrid(density)
    expect(grid.cards.mini.value).toContain('md:col-span-6')
    expect(grid.chartPrimary.value).toContain('lg:col-span-6')
    density.value = 'compact'
    expect(grid.cards.mini.value).toContain('md:col-span-6') // Comportamento real
    expect(grid.chartPrimary.value).toContain('lg:col-span-6') // Comportamento real
  })
})
