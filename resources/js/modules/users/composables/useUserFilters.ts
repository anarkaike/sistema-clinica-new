import { computed, Ref } from 'vue'
import { FilterCategoryFactory } from '@/common/filters/factory/FilterCategoryFactory'
import { useI18n } from 'vue-i18n'
import type { FilterCategory } from '@/common/filters/types/FilterCategory'

interface UseUserFiltersOptions {
  businessId: Ref<number | null | undefined>
}

export function useUserFilters(options: UseUserFiltersOptions): Ref<FilterCategory[]> {
  const { t } = useI18n()
  const businessIdComputed = computed<number>(() => {
    return options.businessId.value ?? 0;
  });
  const filterFactory = new FilterCategoryFactory(businessIdComputed);

  return computed(() => [
    filterFactory.createStaticFilter({
      key: 'status',
      label: t('users.filter.status.label'),
      searchPlaceholder: t('users.filter.status.placeholder'),
      options: [
        { value: 'active', label: t('common.active') },
        { value: 'inactive', label: t('common.inactive') },
      ],
    }).value,
    filterFactory.createStaticFilter({
      key: 'profile',
      label: t('users.filter.profile.label'),
      searchPlaceholder: t('users.filter.profile.placeholder'),
      options: [
        { value: 'admin', label: t('users.profile.admin') },
        { value: 'doctor', label: t('users.profile.doctor') },
        { value: 'patient', label: t('users.profile.patient') },
      ],
    }).value,
    filterFactory.createPeriodFilter({
      key: 'createdAt',
      label: t('users.filter.createdAt.label'),
      title: t('users.filter.createdAt.placeholder'),
      usePredefinedPeriods: true,
    }),
    filterFactory.createPeriodFilter({
      key: 'accessTime',
      label: t('users.filter.accessTime.label'),
      title: t('users.filter.accessTime.placeholder'),
      usePredefinedPeriods: true,
    }),
  ])
}
