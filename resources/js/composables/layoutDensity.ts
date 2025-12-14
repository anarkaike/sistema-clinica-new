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
