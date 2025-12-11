export type PaletteBaseMap = Record<string, string>

const STORE_KEY = 'themeBuilder_palette_base_hex'

export const DEFAULT_BASE_HEX: PaletteBaseMap = {
  neutral: '#737373',
  slate: '#64748B',
  gray: '#6B7280',
  zinc: '#71717A',
  stone: '#78716C',
  red: '#EF4444',
  orange: '#F97316',
  amber: '#F59E0B',
  yellow: '#EAB308',
  lime: '#84CC16',
  green: '#22C55E',
  emerald: '#10B981',
  teal: '#14B8A6',
  cyan: '#06B6D4',
  sky: '#0EA5E9',
  blue: '#3B82F6',
  indigo: '#6366F1',
  violet: '#8B5CF6',
  fuchsia: '#D946EF',
  pink: '#EC4899',
  rose: '#F43F5E',
  black: '#000000',
}

export function getPaletteBaseHexMap(): PaletteBaseMap {
  try {
    const raw = localStorage.getItem(STORE_KEY)
    if (!raw) return { ...DEFAULT_BASE_HEX }
    const obj = JSON.parse(raw)
    return { ...DEFAULT_BASE_HEX, ...(obj || {}) }
  } catch { return { ...DEFAULT_BASE_HEX } }
}

export function setPaletteBaseHexMap(map: PaletteBaseMap) {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(map || {})) } catch {}
}

export function getBaseHex(key: string): string {
  const map = getPaletteBaseHexMap()
  return map[key] || DEFAULT_BASE_HEX[key] || '#CCCCCC'
}

