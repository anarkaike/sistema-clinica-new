import { ref, computed, Ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { FilterCategoryFactory } from '@common/filters/factory/FilterCategoryFactory'
import { useUserStatusOptions } from '@modules/users/data/lookups'
import type { FilterCategory } from '@common/filters/types/FilterCategory'

export function useUserFilters(props: { businessId: Ref<number | null> }): Ref<FilterCategory[]> {
  const { t } = useI18n()
  const userStatusOptions = useUserStatusOptions('value')
  const factory = new FilterCategoryFactory(computed(() => props.businessId.value ?? 0))

  const userFilterCategories = computed<FilterCategory[]>(() => [
    factory.createLookupFilter({
      key: 'status',
      label: t('users.status'),
      lookup: userStatusOptions.data.value || [],
      multiple: true,
      icon: 'CircleCheck',
    }).value,
    factory.createPeriodFilter({
      key: 'created_at',
      label: t('users.createdAt'),
      icon: 'CalendarDays',
      usePredefinedPeriods: true,
    }),
  ])

  return userFilterCategories
}
