import { ref, computed, watch } from 'vue'

export type Density = 'normal' | 'compact'

export function useLayoutDensity(storageKey: string, initial: Density = 'normal') {
  const d = ref<Density>(initial)
  try {
    const saved = typeof window !== 'undefined' ? localStorage.getItem(storageKey) : null
    if (saved === 'compact' || saved === 'normal') d.value = saved as Density
  } catch {}
  function toggle() { d.value = d.value === 'compact' ? 'normal' : 'compact' }
  watch(d, v => {
    try {
      if (typeof window !== 'undefined') localStorage.setItem(storageKey, v)
    } catch {}
  })
  return { density: d, toggle }
}

export function useDensityClasses(densityRef: { value: Density }) {
  const stat = computed(() => {
    return densityRef.value === 'compact'
      ? 'col-span-6 md:col-span-4 lg:col-span-3'
      : 'col-span-12 md:col-span-6 lg:col-span-6'
  })
  const chartPrimary = computed(() => {
    return densityRef.value === 'compact'
      ? 'col-span-12 md:col-span-6 lg:col-span-4'
      : 'col-span-12 md:col-span-6 lg:col-span-6'
  })
  const chartSecondary = computed(() => {
    return densityRef.value === 'compact'
      ? 'col-span-12 md:col-span-6 lg:col-span-4'
      : 'col-span-12 md:col-span-12 lg:col-span-12'
  })
  const chartTertiary = computed(() => {
    return densityRef.value === 'compact'
      ? 'col-span-12 md:col-span-6 lg:col-span-12'
      : 'col-span-12 md:col-span-12 lg:col-span-12'
  })
  return { stat, chartPrimary, chartSecondary, chartTertiary }
}

type BpMap = { base?: string; sm?: string; md?: string; lg?: string; xl?: string }
type PresetDef = { compact: BpMap; normal: BpMap }
const PRESET_DEFINITIONS: Record<string, PresetDef> = {
  'card-mini': {
    compact: { base: 'col-span-6', md: 'col-span-3', lg: 'col-span-3', xl: 'col-span-3' },
    normal:  { base: 'col-span-12', md: 'col-span-6', lg: 'col-span-6', xl: 'col-span-6' }
  },
  'card-min': {
    compact: { base: 'col-span-12', md: 'col-span-3', lg: 'col-span-4', xl: 'col-span-4' },
    normal:  { base: 'col-span-12', md: 'col-span-12', lg: 'col-span-12', xl: 'col-span-12' }
  },
  'card-max': {
    compact: { base: 'col-span-6', md: 'col-span-3', lg: 'col-span-4', xl: 'col-span-4' },
    normal:  { base: 'col-span-12', md: 'col-span-6', lg: 'col-span-12', xl: 'col-span-12' }
  },
  'card-max-max': {
    compact: { base: 'col-span-12', md: 'col-span-12', lg: 'col-span-12', xl: 'col-span-12' },
    normal:  { base: 'col-span-12', md: 'col-span-12', lg: 'col-span-12', xl: 'col-span-12' }
  },
  'card-min-max': {
    compact: { base: 'col-span-12', md: 'col-span-6', lg: 'col-span-8', xl: 'col-span-8' },
    normal:  { base: 'col-span-12', md: 'col-span-6', lg: 'col-span-12', xl: 'col-span-12' }
  },
  'card-2/3': {
    compact: { base: 'col-span-12', md: 'col-span-6', lg: 'col-span-8', xl: 'col-span-8' },
    normal:  { base: 'col-span-12', md: 'col-span-6', lg: 'col-span-12', xl: 'col-span-12' }
  },
  'card-1/3': {
    compact: { base: 'col-span-12', md: 'col-span-6', lg: 'col-span-4', xl: 'col-span-4' },
    normal:  { base: 'col-span-12', md: 'col-span-6', lg: 'col-span-12', xl: 'col-span-12' }
  },
  'card-sm': {
    compact: { base: 'col-span-6', md: 'col-span-6', lg: 'col-span-3' },
    normal: { base: 'col-span-12', md: 'col-span-6', lg: 'col-span-3' }
  },
  'card-md': {
    compact: { base: 'col-span-12', md: 'col-span-6', lg: 'col-span-6' },
    normal: { base: 'col-span-12', md: 'col-span-6', lg: 'col-span-6' }
  },
  'card-lg': {
    compact: { base: 'col-span-12', md: 'col-span-12', lg: 'col-span-12' },
    normal: { base: 'col-span-12', md: 'col-span-12', lg: 'col-span-12' }
  }
}

function classesFromPreset(name: string, dens: Density): string[] {
  const def = PRESET_DEFINITIONS[name]
  if (!def) return []
  const map = dens === 'compact' ? def.compact : def.normal
  const out: string[] = []
  if (map.base) out.push(map.base)
  if (map.sm) out.push(`sm:${map.sm}`)
  if (map.md) out.push(`md:${map.md}`)
  if (map.lg) out.push(`lg:${map.lg}`)
  if (map.xl) out.push(`xl:${map.xl}`)
  return out
}

export function gridCols(densityRefOrValue: { value: Density } | Density, spec: string) {
  return computed(() => {
    const dens = typeof densityRefOrValue === 'string' ? densityRefOrValue : densityRefOrValue.value
    const parts = spec.split(/\s+/).filter(Boolean)
    const tokens: string[] = []
    for (const p of parts) {
      if (p in PRESET_DEFINITIONS) {
        tokens.push(...classesFromPreset(p, dens))
      } else {
        tokens.push(p)
      }
    }
    const out = new Set<string>()
    for (const tk of tokens) {
      const mDensityBp = tk.match(/^(compact|normal):(sm|md|lg|xl):col-(\d{1,2})$/)
      if (mDensityBp) {
        if (mDensityBp[1] === dens) out.add(`${mDensityBp[2]}:col-span-${mDensityBp[3]}`)
        continue
      }
      const mDensity = tk.match(/^(compact|normal):col-(\d{1,2})$/)
      if (mDensity) {
        if (mDensity[1] === dens) out.add(`col-span-${mDensity[2]}`)
        continue
      }
      const mBp = tk.match(/^(sm|md|lg|xl):col-(\d{1,2})$/)
      if (mBp) {
        out.add(`${mBp[1]}:col-span-${mBp[2]}`)
        continue
      }
      const mAny = tk.match(/^col-(\d{1,2})$/)
      if (mAny) {
        out.add(`col-span-${mAny[1]}`)
        continue
      }
      const mDensityBpClass = tk.match(/^(compact|normal):(sm|md|lg|xl):col-span-(\d{1,2})$/)
      if (mDensityBpClass) {
        if (mDensityBpClass[1] === dens) out.add(`${mDensityBpClass[2]}:col-span-${mDensityBpClass[3]}`)
        continue
      }
      const mDensityClass = tk.match(/^(compact|normal):col-span-(\d{1,2})$/)
      if (mDensityClass) {
        if (mDensityClass[1] === dens) out.add(`col-span-${mDensityClass[2]}`)
        continue
      }
      const mBpClass = tk.match(/^(sm|md|lg|xl):col-span-(\d{1,2})$/)
      if (mBpClass) {
        out.add(`${mBpClass[1]}:col-span-${mBpClass[2]}`)
        continue
      }
      const mClass = tk.match(/^col-span-(\d{1,2})$/)
      if (mClass) {
        out.add(`col-span-${mClass[1]}`)
        continue
      }
    }
    if (out.size === 0) out.add('col-span-12')
    return Array.from(out).join(' ')
  })
}

export function useGridCards(densityRefOrValue: { value: Density } | Density) {
  function toCamel(s: string) {
    return s.split('-').map((p, i) => i === 0 ? p : (p.charAt(0).toUpperCase() + p.slice(1))).join('')
  }
  const out: Record<string, ReturnType<typeof gridCols>> = {}
  Object.keys(PRESET_DEFINITIONS)
    .filter(k => k.startsWith('card-'))
    .forEach(k => {
      const prop = toCamel(k.slice(5))
      out[prop] = gridCols(densityRefOrValue as any, k)
    })
  return out
}

export function useGrid(densityRefOrValue: { value: Density } | Density) {
  const densRef = typeof densityRefOrValue === 'string' ? ref(densityRefOrValue as Density) : (densityRefOrValue as { value: Density })
  const cards = useGridCards(densRef)
  const { stat, chartPrimary, chartSecondary, chartTertiary } = useDensityClasses(densRef)
  return { cards, stat, chartPrimary, chartSecondary, chartTertiary }
}
