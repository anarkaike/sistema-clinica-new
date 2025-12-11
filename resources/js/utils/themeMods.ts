export type ModifyOp = { op: 'lighten' | 'darken' | 'saturate' | 'desaturate', amount: number }
export type FieldMods = {
  bg?: ModifyOp[], text?: ModifyOp[], border?: ModifyOp[], shadow?: ModifyOp[], title?: ModifyOp[], subtitle?: ModifyOp[], icon?: ModifyOp[], emphasis?: ModifyOp[]
}
export type AppearanceKey = 'soft' | 'solid' | 'outline' | 'ghost'
export type SubScopeKey = 'default' | 'header' | 'footer'
export type GlobalMods = Record<AppearanceKey, Record<SubScopeKey, FieldMods>>

const STORE_KEY = 'themeBuilder_global_modifies'

export const DEFAULT_FIELD_MODS: FieldMods = {
  bg: [],
  text: [{ op: 'darken', amount: 0.80 }],
  border: [{ op: 'darken', amount: 0.60 }],
  shadow: [{ op: 'darken', amount: 0.85 }],
  title: [{ op: 'darken', amount: 0.30 }],
  subtitle: [{ op: 'darken', amount: 0.10 }],
  icon: [{ op: 'darken', amount: 0.50 }],
  emphasis: [{ op: 'saturate', amount: 0.20 }, { op: 'darken', amount: 0.20 }]
}

export const DEFAULT_GLOBAL_MODS: GlobalMods = {
  soft: { default: { ...DEFAULT_FIELD_MODS }, header: { ...DEFAULT_FIELD_MODS }, footer: { ...DEFAULT_FIELD_MODS } },
  solid: { default: { ...DEFAULT_FIELD_MODS }, header: { ...DEFAULT_FIELD_MODS }, footer: { ...DEFAULT_FIELD_MODS } },
  outline: { default: { ...DEFAULT_FIELD_MODS }, header: { ...DEFAULT_FIELD_MODS }, footer: { ...DEFAULT_FIELD_MODS } },
  ghost: { default: { ...DEFAULT_FIELD_MODS }, header: { ...DEFAULT_FIELD_MODS }, footer: { ...DEFAULT_FIELD_MODS } },
}

export function getGlobalMods(): GlobalMods {
  try {
    const raw = localStorage.getItem(STORE_KEY)
    if (!raw) return { ...DEFAULT_GLOBAL_MODS }
    const obj = JSON.parse(raw)
    return { ...DEFAULT_GLOBAL_MODS, ...(obj || {}) }
  } catch { return { ...DEFAULT_GLOBAL_MODS } }
}

export function setGlobalMods(mods: GlobalMods) {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(mods || {})) } catch {}
}

export function getGlobalFieldMods(appearance: AppearanceKey, subScope: SubScopeKey): FieldMods {
  const all = getGlobalMods()
  const app = all[appearance] || DEFAULT_GLOBAL_MODS.soft
  return app[subScope] || DEFAULT_FIELD_MODS
}

