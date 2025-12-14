import { describe, it, expect, vi } from 'vitest'
import { nextTick } from 'vue'
import { useLayoutDensity, useDensityClasses } from '@/composables/layoutDensity'

describe('useLayoutDensity', () => {
  it('inicia com valor padrão e alterna corretamente', async () => {
    vi.stubGlobal('localStorage', {
      getItem: vi.fn(),
      setItem: vi.fn(),
      removeItem: vi.fn()
    } as any)
    vi.stubGlobal('window', { innerWidth: 1024 } as any)

    const { density, toggle } = useLayoutDensity('test:key', 'normal')
    expect(density.value).toBe('normal')

    toggle()
    await nextTick()
    expect(density.value).toBe('compact')
    expect((localStorage as any).setItem).toHaveBeenCalledWith('test:key', 'compact')

    toggle()
    await nextTick()
    expect(density.value).toBe('normal')
    expect((localStorage as any).setItem).toHaveBeenCalledWith('test:key', 'normal')
  })
})

describe('useDensityClasses', () => {
  it('retorna classes conforme densidade', () => {
    const { density } = useLayoutDensity('test:key', 'normal')
    const { stat, chartPrimary, chartSecondary } = useDensityClasses(density)

    expect(stat.value).toContain('col-span-12')
    expect(chartPrimary.value).toContain('lg:col-span-4')
    expect(chartSecondary.value).toContain('lg:col-span-12')

    density.value = 'compact'
    expect(stat.value).toContain('col-span-6')
    expect(chartPrimary.value).toContain('lg:col-span-4')
    expect(chartSecondary.value).toContain('lg:col-span-4')
  })
}
)
