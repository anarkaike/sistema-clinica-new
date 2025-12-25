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

  const userFilterCategories = computed<FilterCategory[]>(() => [
    factory.createLookupFilter({
      key: 'status',
      label: t('users.status'),
      lookupType: 'user_status',
      selection: 'multiple',
      icon: 'CircleCheck',
    }).value,
    factory.createLookupFilter({
      key: 'role',
      label: t('users.role'),
      options: roleOptions.value,
      selection: 'multiple',
      icon: 'User',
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
