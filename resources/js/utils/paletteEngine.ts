/**
 * Palette Engine – resolve cores, gradientes e estilos por tema/variantes/aparência/target.
 *
 * Princípios:
 * - SOLID: funções pequenas, focadas e tipadas;
 * - TSDoc: documentação clara para uso e extensão;
 * - Extensível: suporta presets JSON de temas (light, dark, alto contraste, sazonais);
 */

import { lightenHex, darkenHex, saturateHex, desaturateHex, hexToRgba } from './color'
import { getVariantStyles } from './theme'

export type Mode = 'light' | 'dark'
export type Appearance = 'soft' | 'solid' | 'outline' | 'ghost'
export type Target = 'ui' | 'text' | 'border' | 'shadow' | 'button' | 'card'

export interface FactorsSpec {
  darken?: number
  lighten?: number
  desaturate?: number
  saturate?: number
  ops?: Array<{ type: 'darken' | 'lighten' | 'desaturate' | 'saturate'; amount: number }>
}

export interface AppearanceSpec {
  general?: FactorsSpec
  start?: FactorsSpec
  end?: FactorsSpec
  border?: FactorsSpec
  text?: FactorsSpec
}

export interface VariantSpec {
  base: string
  text?: string
  overlayText?: string
  border?: string
  hover?: string
  hoverEnd?: string
  bright?: string
  light?: string
}

export interface ThemePreset {
  name: string
  variants: Record<string, VariantSpec>
  appearance: Record<Appearance, AppearanceSpec>
  targets?: Partial<Record<Target, Partial<Record<Appearance, AppearanceSpec>>>>
  backgrounds?: { bg1: string; bg2: string; bg3: string }
}

export interface ResolveOptions {
  variant?: string
  appearance?: Appearance
  target?: Target
}

/**
 * Normaliza o nome da variante seguindo convenções internas.
 */
export function normalizeVariant(v?: string): string {
  const key = String(v || 'neutral').toLowerCase()
  return key === 'purple' ? 'violet' : key
}

/**
 * Calcula texto sobreposto preferencial com base em luminância/contraste.
 */
export function computeOverlayText(hex: string): string {
  const h = String(hex || '').replace('#', '')
  const v = h.length === 3 ? h.split('').map(x => x + x).join('') : h
  const r = parseInt(v.slice(0, 2), 16)
  const g = parseInt(v.slice(2, 4), 16)
  const b = parseInt(v.slice(4, 6), 16)
  const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
  return luminance > 0.6 ? '#000000' : '#ffffff'
}

/**
 * Aplica operações HSL declarativas em uma cor HEX.
 */
export function applyOps(hex: string, spec?: FactorsSpec): string {
  if (!spec) return hex
  let out = hex
  const d = spec.darken ?? 0
  const l = spec.lighten ?? 0
  const ds = spec.desaturate ?? 0
  const st = spec.saturate ?? 0
  if (d) out = darkenHex(out, d)
  if (l) out = lightenHex(out, l)
  if (ds) out = desaturateHex(out, ds)
  if (st) out = saturateHex(out, st)
  const ops = Array.isArray(spec.ops) ? spec.ops : []
  ops.forEach(op => {
    if (op.type === 'darken') out = darkenHex(out, op.amount)
    else if (op.type === 'lighten') out = lightenHex(out, op.amount)
    else if (op.type === 'desaturate') out = desaturateHex(out, op.amount)
    else if (op.type === 'saturate') out = saturateHex(out, op.amount)
  })
  return out
}

/**
 * Carrega um preset de tema. Por ora, usa JSON opcional e cai para estilos padrão.
 */
export async function loadThemePreset(name: string): Promise<ThemePreset> {
  const n = String(name || 'light').toLowerCase()
  const baseAppearance: Record<Appearance, AppearanceSpec> = {
    soft: { general: { darken: 0, desaturate: 0 } },
    solid: { general: { darken: 0.24, desaturate: 0.25 }, text: {} },
    outline: { general: {}, border: {} },
    ghost: { general: {}, text: {} },
  }
  try {
    const mod = await import(/* @vite-ignore */ `../themes/${n}.json`)
    const preset = mod.default as ThemePreset
    // Se o preset não definir variantes, preencher a partir de getVariantStyles
    if (!preset.variants || Object.keys(preset.variants).length === 0) {
      const variants: Record<string, VariantSpec> = {}
      ;['neutral','green','blue','amber','orange','red','violet','pink','yellow','lime','emerald','teal','cyan','sky','indigo','fuchsia','rose','slate','zinc','stone','gray','black'].forEach(k => {
        const s = getVariantStyles(k) || getVariantStyles('neutral')
        variants[k] = { base: s.base, text: s.text, hover: s.hover, hoverEnd: s.hoverEnd, bright: s.bright, light: (s as any).light }
      })
      const defaults = n === 'dark' ? { bg1: '#0f172a', bg2: '#111827', bg3: '#1f2937' } : { bg1: '#ffffff', bg2: '#f5f5f5', bg3: '#fafafa' }
      return { name: preset.name || n, variants, appearance: preset.appearance || baseAppearance, targets: preset.targets, backgrounds: preset.backgrounds || defaults }
    }
    // Garantir backgrounds padrão
    if (!preset.backgrounds) preset.backgrounds = n === 'dark' ? { bg1: '#0f172a', bg2: '#111827', bg3: '#1f2937' } : { bg1: '#ffffff', bg2: '#f5f5f5', bg3: '#fafafa' }
    return preset
  } catch {
    // Fallback: construir a partir de getVariantStyles
    const variants: Record<string, VariantSpec> = {}
    ;['neutral','green','blue','amber','orange','red','violet','pink','yellow','lime','emerald','teal','cyan','sky','indigo','fuchsia','rose','slate','zinc','stone','gray','black'].forEach(k => {
      const s = getVariantStyles(k) || getVariantStyles('neutral')
      variants[k] = { base: s.base, text: s.text, hover: s.hover, hoverEnd: s.hoverEnd, bright: s.bright, light: (s as any).light }
    })
    const defaults = n === 'dark' ? { bg1: '#0f172a', bg2: '#111827', bg3: '#1f2937' } : { bg1: '#ffffff', bg2: '#f5f5f5', bg3: '#fafafa' }
    return { name: n, variants, appearance: baseAppearance, backgrounds: defaults }
  }
}

/**
 * Resolve o spec de fatores para uma combinação.
 */
export function resolveFactors(preset: ThemePreset, appearance: Appearance, target?: Target): AppearanceSpec {
  const base = preset.appearance[appearance] || {}
  const custom = target && preset.targets?.[target]?.[appearance] ? preset.targets[target][appearance] as AppearanceSpec : {}
  return { ...base, ...custom }
}

/**
 * Resolve as cores base de uma variante do preset.
 */
export function pickVariant(preset: ThemePreset, variant?: string): VariantSpec {
  const key = normalizeVariant(variant)
  const v = preset.variants[key] || preset.variants['neutral']
  const overlayText = v.overlayText || computeOverlayText(v.base)
  const border = v.border || darkenHex(v.base, 0.1)
  return { ...v, overlayText, border }
}

/**
 * Resolve tokens genéricos para qualquer target
 */
export function resolveTokenTheme(token: string, opts: ResolveOptions = {}, mode: Mode = 'light', preset?: ThemePreset): string | Record<string, string> {
  const ap = (opts.appearance || 'soft') as Appearance
  const target = opts.target || 'ui'
  const p = preset as ThemePreset
  const factors = resolveFactors(p, ap, target)
  const v = pickVariant(p, opts.variant)
  const isDark = mode === 'dark'

  function baseBg(): string {
    if (ap === 'solid') return v.text || v.base
    if (ap === 'outline' || ap === 'ghost') return 'transparent'
    return isDark ? darkenHex(v.base, 0.35) : '#ffffff'
  }
  function baseBorder(): string {
    if (ap === 'solid') return darkenHex(v.text || v.base, 0.12)
    if (ap === 'outline') return desaturateHex(v.text || v.base, 0.2)
    if (ap === 'ghost') return desaturateHex(v.text || v.base, 0.5)
    return darkenHex(isDark ? darkenHex(v.base, 0.35) : v.base, isDark ? 0.2 : 0.1)
  }
  function startStop(): string { return applyOps(isDark ? (v.text || v.base) : (v.bright || v.text || v.base), factors.start) }
  function endStop(): string { return applyOps(isDark ? (v.hover || v.text || v.base) : (v.hover || v.text || v.base), factors.end) }

  // Mapa de tokens
  switch (token) {
    case 'ui.bg': return baseBg()
    case 'ui.text': return applyOps(isDark ? '#e5e7eb' : (v.text || '#4b5563'), factors.text)
    case 'ui.border': return applyOps(baseBorder(), factors.border)
    case 'ui.gradient': return { start: startStop(), end: endStop() }
    case 'ui.gradient.start': return startStop()
    case 'ui.gradient.end': return endStop()
    case 'ui.hover.bg': {
      const base = baseBg()
      return isDark ? darkenHex(base, 0.08) : lightenHex(base, 0.08)
    }
    case 'text.overlay': return v.overlayText as string
    case 'shadow': {
      const base = isDark ? '#000000' : '#000000'
      const alpha = isDark ? 0.35 : 0.18
      return hexToRgba(base, alpha)
    }
    // Aliases para btn/card mantendo compatibilidade mental
    case 'btn.bg': return ap === 'soft' ? baseBg() : (isDark ? lightenHex(v.hover || v.text || v.base, 0.06) : (v.text || v.base))
    case 'btn.text': return '#ffffff'
    case 'btn.border': return darkenHex(v.text || v.base, 0.08)
    case 'btn.hover': return v.hover || darkenHex(v.text || v.base, 0.12)
    case 'card.body.bg': return baseBg()
    case 'card.body.border': return baseBorder()
    case 'card.header.bg': return ap === 'solid' ? darkenHex(v.text || v.base, 0.05) : hexToRgba(isDark ? darkenHex(v.base, 0.35) : v.base, ap === 'outline' ? 0.18 : (ap === 'ghost' ? 0.12 : 0.3))
    case 'card.header.text': return ap === 'solid' ? '#ffffff' : (v.text || '#4b5563')
    default: return v.text || '#525252'
  }
}

/**
 * Facilita a resolução completa de um bloco UI (bg/text/border/gradient) numa chamada.
 */
export function resolveBlock(opts: ResolveOptions, mode: Mode, preset: ThemePreset): Record<string, string> {
  const bg = resolveTokenTheme('ui.bg', opts, mode, preset) as string
  const text = resolveTokenTheme('ui.text', opts, mode, preset) as string
  const border = resolveTokenTheme('ui.border', opts, mode, preset) as string
  const start = resolveTokenTheme('ui.gradient.start', opts, mode, preset) as string
  const end = resolveTokenTheme('ui.gradient.end', opts, mode, preset) as string
  return { bg, text, border, start, end }
}

/**
 * Composição de gradiente linear CSS a partir de stops.
 */
export function composeLinearGradient(start: string, end: string, angle = 135): string {
  return `linear-gradient(${angle}deg, ${start} 0%, ${end} 100%)`
}
