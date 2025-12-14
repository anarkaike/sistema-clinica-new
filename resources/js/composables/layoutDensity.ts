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
  return { stat, chartPrimary, chartSecondary }
}

function expandPreset(name: string): string[] {
  if (name === 'card-sm') return ['compact:col-6', 'normal:col-12', 'md:col-6', 'lg:col-3']
  if (name === 'card-md') return ['compact:col-12', 'normal:col-12', 'md:col-6', 'lg:col-6']
  if (name === 'card-lg') return ['compact:col-12', 'normal:col-12', 'md:col-12', 'lg:col-12']
  return []
}

export function gridCols(densityRef: { value: Density }, spec: string) {
  return computed(() => {
    const dens = densityRef.value
    const parts = spec.split(/\s+/).filter(Boolean)
    const tokens: string[] = []
    for (const p of parts) {
      if (p === 'card-sm' || p === 'card-md' || p === 'card-lg') {
        tokens.push(...expandPreset(p))
      } else {
        tokens.push(p)
      }
    }
    const out = new Set<string>()
    for (const tk of tokens) {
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
    }
    if (out.size === 0) out.add('col-span-12')
    return Array.from(out).join(' ')
  })
}
