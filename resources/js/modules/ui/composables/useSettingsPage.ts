import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useBusinessesPage } from '@modules/businesses/composables/useBusinessesPage'
import { useBusinessUnitsPage } from '@modules/business_units/composables/useBusinessUnitsPage'
import { useDensityProvider } from '@composables/layoutDensity'

export function useSettingsPage() {
  const { t } = useI18n()
  const businessesPage = useBusinessesPage()
  const businessUnitsPage = useBusinessUnitsPage(businessesPage.businessId)

  const layoutDensity = useDensityProvider('settings:density')

  const footerInfos = ref([])

  return {
    businessesPage,
    businessUnitsPage,
    context: {
      t,
      layoutDensity,
      footerInfos
    }
  }
}
