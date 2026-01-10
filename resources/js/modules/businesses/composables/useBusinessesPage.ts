import { computed, onMounted } from 'vue'
import { useAuthStore } from '@stores/auth'
import { pinia } from '@/stores'
import { currentBusiness } from '@modules/auth/domain/model'
import { autoModules } from '@modules/auto/entities'
import { storeToRefs } from 'pinia'
import { useBusinessById } from '../data/queries'

export function useBusinessesPage() {
  const auth = useAuthStore(pinia)

  const businessId = computed(() => currentBusiness()?.business_id || auth.business?.business_id || 0)

  const businessesCatalog = autoModules.businesses.useCatalog(pinia)
  const { records: bizRecords } = storeToRefs(businessesCatalog)

  onMounted(async () => {
    try { await businessesCatalog.hydrate() } catch { }
  })

  const businessQuery = useBusinessById(businessId.value, businessId.value)

  const generalLoading = computed(() => {
    const loading = !!(businessQuery.isLoading?.value || businessQuery.isFetching?.value)
    return loading && !businessWithId.value
  })

  const business = computed(() => {
    const fromStore = bizRecords.value?.get(Number(businessId.value)) || null
    return fromStore || businessQuery?.data?.value || auth.business || null
  })

  const businessWithId = computed(() => {
    const b = business.value || null
    if (!b) return null
    const id = (b.id ?? b.business_id)
    return id != null ? { ...b, id } : b
  })

  return {
    businessId,
    businessesCatalog,
    bizRecords,
    businessQuery,
    generalLoading,
    business,
    businessWithId,
  }
}
