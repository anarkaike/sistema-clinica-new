import { describe, it, expect } from 'vitest'
import { loadThemePreset, resolveTokenTheme, composeLinearGradient } from '../../utils/paletteEngine'

describe('paletteEngine', () => {
  it('carrega preset light e resolve tokens básicos', async () => {
    const preset = await loadThemePreset('light')
    expect(preset.name).toBe('light')
    const bg = resolveTokenTheme('ui.bg', { variant: 'neutral', appearance: 'soft', target: 'ui' }, 'light', preset)
    expect(typeof bg).toBe('string')
    const text = resolveTokenTheme('ui.text', { variant: 'neutral', appearance: 'soft', target: 'ui' }, 'light', preset)
    expect(typeof text).toBe('string')
  })

  it('resolve gradiente start/end e compõe CSS', async () => {
    const preset = await loadThemePreset('dark')
    const start = resolveTokenTheme('ui.gradient.start', { variant: 'blue', appearance: 'soft', target: 'ui' }, 'dark', preset) as string
    const end = resolveTokenTheme('ui.gradient.end', { variant: 'blue', appearance: 'soft', target: 'ui' }, 'dark', preset) as string
    const css = composeLinearGradient(start, end)
    expect(css).toContain('linear-gradient')
  })

  it('resolve tokens btn.* para botão', async () => {
    const preset = await loadThemePreset('light')
    const bg = resolveTokenTheme('btn.bg', { variant: 'violet', appearance: 'solid', target: 'button' }, 'light', preset) as string
    const text = resolveTokenTheme('btn.text', { variant: 'violet', appearance: 'solid', target: 'button' }, 'light', preset) as string
    expect(typeof bg).toBe('string')
    expect(text).toBe('#ffffff')
  })
})

