import { ref, computed, watch, provide, inject, type Ref, type ComputedRef } from 'vue'
import { useDensityStore, densityOrder, isDensitySetting, type DensitySetting, type DensityFeeling } from '@stores/density'

type MaybeRef<T> = T | Ref<T>

export type DensityController = {
  storageKey: Ref<string>
  setting: Ref<DensitySetting>
  density: ComputedRef<DensityFeeling>
  set: (value: DensitySetting) => void
  toggle: (direction?: 'next' | 'prev') => void
}

export const DensityContextSymbol = Symbol('DensityContext')
const CYCLE_OPTIONS: DensitySetting[] = ['auto', ...densityOrder]

function normalizeKey(input: MaybeRef<string>): Ref<string> {
  if (typeof input === 'string') return ref(input)
  return input
}

function createDensityController(storageKey: Ref<string>, initial: DensitySetting): DensityController {
  const store = useDensityStore()
  const setting = ref<DensitySetting>(initial)

  const loadFromStorage = (key: string): DensitySetting | null => {
    if (typeof window === 'undefined') return null
    try {
      const saved = localStorage.getItem(key)
      return saved && isDensitySetting(saved) ? saved : null
    } catch {
      return null
    }
  }

  const persist = (key: string, value: DensitySetting) => {
    if (typeof window === 'undefined') return
    try {
      localStorage.setItem(key, value)
    } catch {
      // noop
    }
  }

  const hydrate = (key: string) => {
    const stored = loadFromStorage(key)
    if (stored) {
      setting.value = stored
    } else {
      setting.value = initial
    }
  }

  watch(
    () => storageKey.value,
    (key) => {
      if (key) hydrate(key)
    },
    { immediate: true }
  )

  watch(
    [() => storageKey.value, setting],
    ([key, value]) => {
      if (!key) return
      persist(key, value)
    }
  )

  const density = computed<DensityFeeling>(() => {
    return setting.value === 'auto' ? store.effectiveProfileDensity : setting.value
  })

  const set = (value: DensitySetting) => {
    if (isDensitySetting(value)) setting.value = value
  }

  const toggle = (direction: 'next' | 'prev' = 'next') => {
    const idx = CYCLE_OPTIONS.indexOf(setting.value)
    const delta = direction === 'prev' ? -1 : 1
    const nextIndex = (idx + delta + CYCLE_OPTIONS.length) % CYCLE_OPTIONS.length
    setting.value = CYCLE_OPTIONS[nextIndex]
  }

  return { storageKey, setting, density, set, toggle }
}

export function useDensityProvider(storageKey: MaybeRef<string>, initial: DensitySetting = 'auto'): DensityController {
  const keyRef = normalizeKey(storageKey)
  const controller = createDensityController(keyRef, initial)
  provide(DensityContextSymbol, controller)
  return controller
}

export function useDensityContext(optional = false): DensityController | null {
  const ctx = inject<DensityController | null>(DensityContextSymbol, null)
  if (!ctx && !optional) {
    throw new Error('[density] Nenhum provedor encontrado. Certifique-se de chamar useDensityProvider no componente pai.')
  }
  return ctx
}

export function provideDensityController(controller: DensityController) {
  provide(DensityContextSymbol, controller)
}

export function useLayoutDensity(storageKey: string, initial: DensitySetting = 'auto') {
  const controller = createDensityController(ref(storageKey), initial)
  return {
    ...controller,
    selection: controller.setting
  }
}

export function useDensityClasses(densityRef: { value: DensityFeeling }) {
  const stat = computed(() => {
    if (densityRef.value === 'compact') return 'col-span-6 md:col-span-4 lg:col-span-3'
    if (densityRef.value === 'spacious') return 'col-span-12 md:col-span-12 lg:col-span-12'
    return 'col-span-12 md:col-span-6 lg:col-span-6'
  })
  const chartPrimary = computed(() => {
    if (densityRef.value === 'compact') return 'col-span-12 md:col-span-6 lg:col-span-4'
    if (densityRef.value === 'spacious') return 'col-span-12 md:col-span-12 lg:col-span-12'
    return 'col-span-12 md:col-span-6 lg:col-span-6'
  })
  const chartSecondary = computed(() => {
    if (densityRef.value === 'compact') return 'col-span-12 md:col-span-6 lg:col-span-4'
    if (densityRef.value === 'spacious') return 'col-span-12 md:col-span-12 lg:col-span-12'
    return 'col-span-12 md:col-span-12 lg:col-span-12'
  })
  const chartTertiary = computed(() => {
    if (densityRef.value === 'compact') return 'col-span-12 md:col-span-6 lg:col-span-12'
    return 'col-span-12 md:col-span-12 lg:col-span-12'
  })
  return { stat, chartPrimary, chartSecondary, chartTertiary }
}

type BpMap = { base?: string; sm?: string; md?: string; lg?: string; xl?: string }
type PresetDef = Record<DensityFeeling, BpMap>
const PRESET_DEFINITIONS: Record<string, PresetDef> = {
  'card-mini': {
    compact: { base: 'col-span-6', md: 'col-span-3', lg: 'col-span-3', xl: 'col-span-3' },
    normal: { base: 'col-span-12', md: 'col-span-6', lg: 'col-span-6', xl: 'col-span-6' },
    spacious: { base: 'col-span-12', md: 'col-span-12', lg: 'col-span-12', xl: 'col-span-12' }
  },
  'card-min': {
    compact: { base: 'col-span-12', md: 'col-span-3', lg: 'col-span-4', xl: 'col-span-4' },
    normal: { base: 'col-span-12', md: 'col-span-12', lg: 'col-span-12', xl: 'col-span-12' },
    spacious: { base: 'col-span-12', md: 'col-span-12', lg: 'col-span-12', xl: 'col-span-12' }
  },
  'card-max': {
    compact: { base: 'col-span-6', md: 'col-span-3', lg: 'col-span-4', xl: 'col-span-4' },
    normal: { base: 'col-span-12', md: 'col-span-6', lg: 'col-span-12', xl: 'col-span-12' },
    spacious: { base: 'col-span-12', md: 'col-span-12', lg: 'col-span-12', xl: 'col-span-12' }
  },
  'card-max-max': {
    compact: { base: 'col-span-12', md: 'col-span-12', lg: 'col-span-12', xl: 'col-span-12' },
    normal: { base: 'col-span-12', md: 'col-span-12', lg: 'col-span-12', xl: 'col-span-12' },
    spacious: { base: 'col-span-12', md: 'col-span-12', lg: 'col-span-12', xl: 'col-span-12' }
  },
  'card-min-max': {
    compact: { base: 'col-span-12', md: 'col-span-6', lg: 'col-span-8', xl: 'col-span-8' },
    normal: { base: 'col-span-12', md: 'col-span-6', lg: 'col-span-12', xl: 'col-span-12' },
    spacious: { base: 'col-span-12', md: 'col-span-12', lg: 'col-span-12', xl: 'col-span-12' }
  },
  'card-2/3': {
    compact: { base: 'col-span-12', md: 'col-span-6', lg: 'col-span-8', xl: 'col-span-8' },
    normal: { base: 'col-span-12', md: 'col-span-6', lg: 'col-span-12', xl: 'col-span-12' },
    spacious: { base: 'col-span-12', md: 'col-span-12', lg: 'col-span-12', xl: 'col-span-12' }
  },
  'card-1/3': {
    compact: { base: 'col-span-12', md: 'col-span-6', lg: 'col-span-4', xl: 'col-span-4' },
    normal: { base: 'col-span-12', md: 'col-span-6', lg: 'col-span-12', xl: 'col-span-12' },
    spacious: { base: 'col-span-12', md: 'col-span-12', lg: 'col-span-12', xl: 'col-span-12' }
  },
  'card-sm': {
    compact: { base: 'col-span-6', md: 'col-span-6', lg: 'col-span-3' },
    normal: { base: 'col-span-12', md: 'col-span-6', lg: 'col-span-3' },
    spacious: { base: 'col-span-12', md: 'col-span-12', lg: 'col-span-6' }
  },
  'card-md': {
    compact: { base: 'col-span-12', md: 'col-span-6', lg: 'col-span-6' },
    normal: { base: 'col-span-12', md: 'col-span-6', lg: 'col-span-6' },
    spacious: { base: 'col-span-12', md: 'col-span-12', lg: 'col-span-12' }
  },
  'card-lg': {
    compact: { base: 'col-span-12', md: 'col-span-12', lg: 'col-span-12' },
    normal: { base: 'col-span-12', md: 'col-span-12', lg: 'col-span-12' },
    spacious: { base: 'col-span-12', md: 'col-span-12', lg: 'col-span-12' }
  }
}

function classesFromPreset(name: string, dens: DensityFeeling): string[] {
  const def = PRESET_DEFINITIONS[name]
  if (!def) return []
  const map = def[dens]
  const out: string[] = []
  if (map.base) out.push(map.base)
  if (map.sm) out.push(`sm:${map.sm}`)
  if (map.md) out.push(`md:${map.md}`)
  if (map.lg) out.push(`lg:${map.lg}`)
  if (map.xl) out.push(`xl:${map.xl}`)
  return out
}

function resolveDensityRef(densityRefOrValue?: { value: DensityFeeling } | DensityFeeling) {
  if (densityRefOrValue) {
    return typeof densityRefOrValue === 'string' ? ref(densityRefOrValue) : densityRefOrValue
  }
  const ctx = useDensityContext(true)
  if (ctx) return ctx.density
  return ref<DensityFeeling>('normal')
}

export function gridCols(densityRefOrValue: { value: DensityFeeling } | DensityFeeling, spec: string) {
  return computed(() => {
    const densityRef = resolveDensityRef(densityRefOrValue)
    const dens = densityRef.value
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
    const densityRegex = '(compact|normal|spacious)'
    for (const tk of tokens) {
      const mDensityBp = tk.match(new RegExp(`^${densityRegex}:(sm|md|lg|xl):col-(\\d{1,2})$`))
      if (mDensityBp) {
        if (mDensityBp[1] === dens) out.add(`${mDensityBp[2]}:col-span-${mDensityBp[3]}`)
        continue
      }
      const mDensity = tk.match(new RegExp(`^${densityRegex}:col-(\\d{1,2})$`))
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
      const mDensityBpClass = tk.match(new RegExp(`^${densityRegex}:(sm|md|lg|xl):col-span-(\\d{1,2})$`))
      if (mDensityBpClass) {
        if (mDensityBpClass[1] === dens) out.add(`${mDensityBpClass[2]}:col-span-${mDensityBpClass[3]}`)
        continue
      }
      const mDensityClass = tk.match(new RegExp(`^${densityRegex}:col-span-(\\d{1,2})$`))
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

export function useGridCards(densityRefOrValue?: { value: DensityFeeling } | DensityFeeling) {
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

export function useGrid(densityRefOrValue?: { value: DensityFeeling } | DensityFeeling) {
  const densRef = resolveDensityRef(densityRefOrValue)
  const cards = useGridCards(densRef)
  const { stat, chartPrimary, chartSecondary, chartTertiary } = useDensityClasses(densRef)
  return { cards, stat, chartPrimary, chartSecondary, chartTertiary }
}
