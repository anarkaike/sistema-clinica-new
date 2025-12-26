import { computed, onMounted, ref } from 'vue'
import { useAuthStore } from '@stores/auth'
import { pinia } from '@/stores'
import { currentBusiness } from '@modules/auth/domain/model'
import { autoModules } from '@modules/auto/entities'
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'
import { useLayoutDensity } from '@/composables/layoutDensity'
import { useBusinessesPage } from '@/modules/businesses/composables/useBusinessesPage'
import { useBusinessUnitsPage } from '@/modules/business_units/composables/useBusinessUnitsPage'

export function useSettingsPage() {
  const { t }                   = useI18n()
  const auth                    = useAuthStore(pinia)
  const businessId              = computed(() => currentBusiness()?.business_id || auth.business?.business_id || 0)
  const businessesCatalog       = autoModules.businesses.useCatalog(pinia)
  const businessesCatalogRef    = storeToRefs(businessesCatalog)
  const layoutDensity           = useLayoutDensity('ui:settingsLayoutDensity', 'normal')

  const businessesPage          = useBusinessesPage()
  const businessUnitsPage       = useBusinessUnitsPage(businessesPage.businessId)


  const footerInfos = ref([
    { label: t('common.footerStats.appointmentTotal', { count: 200 }),  value: 'appointment_total',     props: { class: '!text-blue-500 !bg-blue-80'      }},
    { label: t('common.footerStats.confirmedTotal',   { count: 150 }),  value: 'appointment_confirmed', props: { class: '!text-green-500 !bg-green-50'    }},
    { label: t('common.footerStats.noShowTotal',      { count: 45 }),   value: 'appointment_no-show',   props: { class: '!text-amber-500 !bg-amber-50'    }},
    { label: t('common.footerStats.canceledTotal',    { count: 5 }),    value: 'appointment_canceled',  props: { class: '!text-orange-500 !bg-orange-50'  }}
  ])

  onMounted(async () => {
    try { await businessesCatalog.hydrate() } catch {}
  })

  /**
   * Context: raiz default para contextos que não são os principais/raiz deste composable
   */
  return {
    businessesPage,
    businessUnitsPage,
    context: {
        t,
        auth,
        businessId,
        businessesCatalog,
        businessesCatalogRef,
        layoutDensity,
        footerInfos
    }
  }
}


