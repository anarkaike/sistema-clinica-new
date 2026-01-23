import { ref, computed, Ref, unref } from 'vue'
import { useI18n } from 'vue-i18n'
import { FilterCategoryFactory } from '@common/filters/factory/FilterCategoryFactory'
import { useUserStatusOptions } from '@modules/users/data/lookups'
import type { FilterCategory } from '@common/filters/types/FilterCategory'
import { useListRoles } from '@modules/roles/data/queries'
import { useRolesCatalog } from '@modules/roles/catalog/roles.store'
import { pinia } from '@/stores'
import { storeToRefs } from 'pinia'
import { logger } from '@/utils/logger'

export function useUserFilters(props: { businessId: Ref<number | null> }): Ref<FilterCategory[]> {
  const { t } = useI18n()
  const userStatusOptions = useUserStatusOptions('value')
  const factory = new FilterCategoryFactory(computed(() => props.businessId.value ?? 0))

  const statusFilter = factory.createLookupFilter({
    key: 'status',
    label: t('users.filters.status'),
    lookupType: 'user_status',
    selection: 'multiple',
    icon: 'CircleCheck',
    valueMapper: (user: any) => {
      if (user?.membership?.status) return user.membership.status
      if (user?.is_active === true) return 'active'
      if (user?.is_active === false) return 'inactive'
      return 'active'
    }
  })

  const rolesParams = computed(() => ({
    search: '',
    page: 1,
    per_page: 100,
    filters: {}
  }))

  // Pass the Ref directly to support reactivity when businessId changes (e.g. after login/hydration)
  const rolesQuery = useListRoles(props.businessId, rolesParams)
  const rolesStore = useRolesCatalog(pinia)
  const { records: rolesRecords } = storeToRefs(rolesStore)

  const roleOptions = computed(() => {
    // Try to get from store first
    const catalogRoles = Array.from(rolesRecords.value.values())
    if (catalogRoles.length > 0) {
      return catalogRoles.map((role: any) => ({
        value: role.slug,
        label: role.role_name,
        id: role.id || role.role_id,
      }))
    }

    // Fallback to query data
    const queryData = rolesQuery.data?.value
    // entityQueriesFactory returns { rows: items, ... }
    const queryRows = queryData?.rows || []

    if (Array.isArray(queryRows) && queryRows.length > 0) {
      return queryRows.map((role: any) => ({
        value: role.slug,
        label: role.role_name,
        id: role.id || role.role_id,
      }))
    }

    return []
  })

  // Create the filter inside a computed to ensure it updates when options change
  const roleFilter = computed(() => {
    const options = roleOptions.value
    logger.log('[useUserFilters] roleOptions updated:', options.length)

    return factory.create({
      key: 'perfil',
      label: t('users.filters.profile'),
      staticOptions: options,
      selection: 'multiple',
      icon: 'User',
      valueMapper: (user: any) => user?.membership?.role?.slug || user?.role
    }).value
  })

  const userFilterCategories = computed<FilterCategory[]>(() => [
    statusFilter.value,
    roleFilter.value, // This is now fully reactive
    factory.createPeriodFilter({
      key: 'created_at',
      label: t('users.filters.createdAt'),
      icon: 'CalendarDays',
      usePredefinedPeriods: true,
    }),
  ])

  return userFilterCategories
}
