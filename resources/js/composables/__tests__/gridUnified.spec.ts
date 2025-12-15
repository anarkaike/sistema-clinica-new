import { describe, it, expect } from 'vitest'
import { useLayoutDensity, useGrid } from '@/composables/layoutDensity'

describe('useGrid', () => {
  it('retorna cards e charts reativos em um único objeto', () => {
    const { density } = useLayoutDensity('x', 'normal')
    const grid = useGrid(density)
    expect(grid.cards.mini.value).toContain('md:col-span-6')
    expect(grid.chartPrimary.value).toContain('lg:col-span-6')
    density.value = 'compact'
    expect(grid.cards.mini.value).toContain('md:col-span-3')
    expect(grid.chartPrimary.value).toContain('lg:col-span-4')
  })
})
