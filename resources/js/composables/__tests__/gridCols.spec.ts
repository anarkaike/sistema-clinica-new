import { describe, it, expect, vi } from 'vitest'
import { useLayoutDensity, gridCols } from '@/composables/layoutDensity'

describe('gridCols', () => {
  it('aplica colunas por densidade', () => {
    const { density } = useLayoutDensity('x', 'normal')
    const cls = gridCols(density, 'compact:col-6 normal:col-12')
    expect(cls.value).toContain('col-span-12')
    density.value = 'compact'
    expect(cls.value).toContain('col-span-6')
  })

  it('expande presets de cards', () => {
    const { density } = useLayoutDensity('x', 'compact')
    const cls = gridCols(density, 'card-sm')
    expect(cls.value).toContain('col-span-6')
    expect(cls.value).toContain('md:col-span-6')
    expect(cls.value).toContain('lg:col-span-3')
  })

  it('aceita breakpoints explícitos', () => {
    const { density } = useLayoutDensity('x', 'normal')
    const cls = gridCols(density, 'col-12 md:col-6 lg:col-4')
    expect(cls.value).toContain('col-span-12')
    expect(cls.value).toContain('md:col-span-6')
    expect(cls.value).toContain('lg:col-span-4')
  })
})
