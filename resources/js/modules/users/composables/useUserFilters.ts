import { computed, Ref } from 'vue'
import { FilterCategoryFactory, FilterCategory } from '@/Components/FilterDropdown/FilterCategoryFactory' // Assumindo o caminho correto

interface UseUserFiltersOptions {
  businessId: number;
  t: (key: string) => string; // Função de tradução
}

export function useUserFilters(options: UseUserFiltersOptions) {
  const { businessId, t } = options

  const filterFactory = new FilterCategoryFactory(businessId)

  const statusFilterRef = filterFactory.createLookupFilter({
    key: 'status',
    lookupType: 'user_status',
    label: t('users.filters.status'),
    icon: 'BadgeCheck',
    field: 'is_active',
    selection: 'single',
    valueMapper: (user: any) => user?.is_active ? 'active' : 'inactive'
  })

  const profileFilterRef = filterFactory.createProviderFilter({
    key: 'perfil',
    providerKey: 'user_profile',
    label: t('users.filters.profile'),
    icon: 'Users',
    field: 'role',
    searchable: true,
    searchPlaceholder: t('users.filters.searchProfiles'),
    selection: 'multiple'
  })

  const createdAtFilter = filterFactory.createPeriodFilter({
    key: 'criado_em',
    label: t('users.filters.createdAt'),
    title: t('users.filters.createdPeriod'),
    icon: 'Calendar'
  })

  const accessTimeFilter = filterFactory.createTimeRangeFilter({
    key: 'hora_acesso',
    label: t('users.filters.accessTime'),
    title: t('users.filters.accessTimeRange'),
    icon: 'Clock'
  })

  const userFilterCategories = computed<FilterCategory[]>(() => [
    statusFilterRef.value,
    profileFilterRef.value,
    createdAtFilter,
    accessTimeFilter
  ])

  return {
    userFilterCategories
  }
}