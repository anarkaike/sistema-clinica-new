import { computed, watch, Ref, ref, onUnmounted } from 'vue'
import { computePages } from './pagination'
import { formatLastSync } from './lastSync'

export function useEntityIndex(
  businessIdRef: Ref<number>,
  store: any,
  keys: any,
  resyncFn: (businessId: number, params: any) => Promise<any>,
  paramsRefs: { searchRef: Ref<string>, pageRef: Ref<number>, pageSizeRef: Ref<number>, filtersRef: Ref<Record<string, any>> }
) {
  const pages = computed(() => {
    const sumKey = keys.summary(businessIdRef.value, { search: paramsRefs.searchRef.value, filters: paramsRefs.filtersRef.value })
    const summary = store.getSummary(sumKey)
    const totalServer = summary?.meta?.total
    const totalLocal = store.order.length
    const total = totalServer ?? totalLocal
    return computePages(total, paramsRefs.pageSizeRef.value)
  })

  const lastSyncLabel = computed(() => {
    const key = keys.list(businessIdRef.value, { search: paramsRefs.searchRef.value, page: paramsRefs.pageRef.value, per_page: paramsRefs.pageSizeRef.value, filters: paramsRefs.filtersRef.value })
    const idx = store.getIndex(key)
    if (idx?.meta?.lastSyncAt) return formatLastSync(idx?.meta)
    const sumKey = keys.summary(businessIdRef.value, { search: paramsRefs.searchRef.value, filters: paramsRefs.filtersRef.value })
    const summary = store.getSummary(sumKey)
    const meta = summary?.meta?.serverTime ? { lastSyncAt: summary.meta.serverTime } : undefined
    return formatLastSync(meta)
  })

  const syncing = computed(() => false)

  // Controle para evitar execuções simultâneas
  const isResyncing = ref(false)
  const resyncTimer = ref<ReturnType<typeof setTimeout> | null>(null)

  // Usa watch com dependências explícitas ao invés de watchEffect para evitar loops
  watch(
    [
      () => businessIdRef.value,
      () => paramsRefs.searchRef.value,
      () => paramsRefs.pageRef.value,
      () => paramsRefs.pageSizeRef.value,
      () => paramsRefs.filtersRef.value
    ],
    async ([businessId, search, page, pageSize, filters]) => {
      const b = businessId
      if (!b) return
      if (isResyncing.value) return
      
      // Debounce para evitar múltiplas execuções rápidas
      if (resyncTimer.value) {
        clearTimeout(resyncTimer.value)
      }
      
      resyncTimer.value = setTimeout(async () => {
        if (isResyncing.value) return
        isResyncing.value = true
        try {
          await resyncFn(b, { search, page, per_page: pageSize, filters })
        } finally {
          isResyncing.value = false
        }
      }, 300) // Debounce de 300ms
    },
    { immediate: false } // Não executa imediatamente - só quando dependências mudarem
  )

  // Limpa timer ao desmontar
  onUnmounted(() => {
    if (resyncTimer.value) {
      clearTimeout(resyncTimer.value)
    }
  })

  async function onSyncNow(){
    const b = businessIdRef.value
    if (!b) return
    await resyncFn(b, { search: paramsRefs.searchRef.value, page: paramsRefs.pageRef.value, per_page: paramsRefs.pageSizeRef.value, filters: paramsRefs.filtersRef.value })
  }

  return { pages, lastSyncLabel, syncing, onSyncNow }
}
