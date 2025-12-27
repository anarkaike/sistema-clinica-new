import { ref, computed, Ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { FilterCategoryFactory } from '@common/filters/factory/FilterCategoryFactory'
import { useUserStatusOptions } from '@modules/users/data/lookups'
import type { FilterCategory } from '@common/filters/types/FilterCategory'
import { useListRoles } from '@modules/roles/data/queries'
import { useRolesCatalog } from '@modules/roles/catalog/roles.store'
import { pinia } from '@/stores'
import { storeToRefs } from 'pinia'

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
  })

  const rolesParams = computed(() => ({
    search: '',
    page: 1,
    per_page: 100,
    filters: {}
  }))
  const rolesQuery = useListRoles(props.businessId.value || 1, rolesParams)
  const rolesStore = useRolesCatalog(pinia)
  const { records: rolesRecords } = storeToRefs(rolesStore)

  const roleOptions = computed(() => {
    const catalogRoles = Array.from(rolesRecords.value.values())
    if (catalogRoles.length > 0) {
      return catalogRoles.map((role: any) => ({
        value: role.slug,
        label: role.role_name,
        id: role.id || role.role_id,
      }))
    }

    const queryData = rolesQuery.data?.value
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

  const roleFilter = factory.createStaticFilter({
    key: 'role',
    label: t('users.filters.profile'),
    options: roleOptions.value,
    selection: 'multiple',
    icon: 'User',
  })

  // Watch roleOptions to update the static filter options manually since factory.createStaticFilter 
  // currently doesn't support reactive options if passed as a plain array.
  // Actually, factory.createStaticFilter returns a computed, but it uses the options passed at creation time.
  // Let's check if we can make it more reactive in the factory later, but for now this is a better structure.

  const userFilterCategories = computed<FilterCategory[]>(() => [
    statusFilter.value,
    {
      ...roleFilter.value,
      options: roleOptions.value
    },
    factory.createPeriodFilter({
      key: 'created_at',
      label: t('users.filters.createdAt'),
      icon: 'CalendarDays',
      usePredefinedPeriods: true,
    }),
  ])

  return userFilterCategories
}
