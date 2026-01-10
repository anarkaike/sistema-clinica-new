<template>
  <EntityIndexPage
    data-cy="users-page"
    ref="entityIndexPageRef"
    :title="t('users.title')"
    :subtitle="t('users.subtitle')"
    :title-page="t('users.titlePage')"
    :subtitle-page="t('users.subtitlePage')"
    :pages="pages"
    :lastSyncLabel="lastSyncLabel"
    :lastSyncText="t('common.lastSync')"
    :syncing="syncing"
    :onSyncNow="onSyncNow"
    :searchPlaceholder="t('users.searchPlaceholder')"
    v-model:search="search"
    v-model:page="page"
    v-model:pageSize="pageSize"
    v-model:filters="filters"
    v-model:editingEntity="editingEntity"
    :formComponent="UserForm"
    :formModalTitle="t('users.newUser')"
    :formModalSubtitle="t('components.modals.quickRegister')"
    :formModalEditTitle="t('users.editUser')"
    :formModalEditSubtitle="t('users.editingUser')"
    :createButtonLabel="t('users.newUser')"
  >


    <template #header-actions>
      <FiltersButton
        data-cy="filters-button"
        :categories="userFilterCategories"
        v-model:modelValue="filters"
        :persistInUrl="true"
        paramPrefix="uf"
        :counts="filterCounts"
      />
    </template>
    <template #pre-body-content>
      <StatCard class="col-span-12 md:col-span-3" title="Usuários Ativos" delta-sufix=" usuários inativos" :value="usersStats.ativos" :delta="0" icon="CircleDollarSign" variant="sky" variantStyle="soft" />
      <StatCard class="col-span-12 md:col-span-3" title="Usuários Inativos" delta-sufix=" usuários inativos" :value="usersStats.inativos" :delta="0" icon="CircleDollarSign" variant="sky" variantStyle="soft" />
      <StatCard class="col-span-12 md:col-span-3" title="Profissionais" delta-sufix=" usuários inativos" :value="usersStats.profissionais" :delta="0" icon="CircleDollarSign" variant="sky" variantStyle="soft" />
      <StatCard class="col-span-12 md:col-span-3" title="Recepcionistas" delta-sufix=" usuários inativos" :value="usersStats.recepcionistas" :delta="0" icon="CircleDollarSign" variant="sky" variantStyle="soft" />
    </template>
    <template #default="{ search, searchLive, page, per_page, filters }">
      <div class="card-lg" data-cy="users-list-wrapper">
        <ListUsers
          :businessId="businessId"
          :search="search"
          :searchLive="searchLive"
          :page="page"
          :per_page="per_page"
          :filters="filters"
          @edit-click="handleEditUser"
          @delete-click="handleDeleteUser"
        />
      </div>
    </template>
  </EntityIndexPage>
</template>

<script setup lang="ts">
import EntityIndexPage                    from '@components/pages/EntityIndexPage.vue'
import FiltersButton                      from '@components/ui/buttons/FiltersButton'
import StatCard                           from '@components/ui/StatCard.vue'
import ListUsers                          from '@modules/users/ui/ListUsers.vue'
import { ref, Ref }                       from 'vue'
import { useI18n }                        from 'vue-i18n'
import { useAuthStore }                   from '@stores/auth'
import { pinia }                          from '@/stores'
import { useUsersCatalog }                from '@modules/users/catalog/users.store'
import { storeToRefs }                    from 'pinia'
import { useFilteredPagedList }           from '@common/lists/useFilteredPagedList'
import { useEntityIndex }                 from '@common/lists/useEntityIndex'
import { userMatches, scopeByBusiness }   from '@modules/users/utils/filter'
import { usersKeys, keyToString }         from '@modules/users/data/keys'
import { resyncStale }                    from '@modules/users/data/queries'
import { useUserStatusOptions }           from '@modules/users/data/lookups'
import UserForm                           from '@modules/users/ui/UserForm.vue'
import { useFilterCounts }                from '@composables/useFilterCounts'
import type { User }                      from '@modules/users/domain/model'
import { useUserFilters }                 from '@/modules/users/composables/useUserFilters'
import { useRemoveUser }                  from '@modules/users/data/queries'
import { computed }                        from 'vue'

const { t }                               = useI18n()
const search                              = ref('')
const page                                = ref(1)
const pageSize                            = ref(5)
const filters                             = ref({})
const editingEntity                       = ref<User | null>(null)
const entityIndexPageRef                  = ref<InstanceType<typeof EntityIndexPage> | null>(null)
const userStatusOptions                   = useUserStatusOptions('value')
const auth                                = useAuthStore(pinia)
const { businessId }                      = storeToRefs(auth)
const userFilterCategories                = useUserFilters({ businessId })
const syncing                             = ref(false)
const store                               = useUsersCatalog(pinia)
const { records }                         = storeToRefs(store) as { records: Ref<Map<any, User>> }
const { meta }                            = useFilteredPagedList<User>(records, { businessIdRef: businessId, searchRef: search, pageRef: page, perPageRef: pageSize, matchFn: userMatches, scopeFn: scopeByBusiness })
const { pages, lastSyncLabel, onSyncNow } = useEntityIndex(businessId, store, usersKeys, resyncStale, { searchRef: search, pageRef: page, pageSizeRef: pageSize, filtersRef: filters })
const { filterCounts }                    = useFilterCounts({
  search,
  filters,
  records,
  businessId,
  filterCategories: userFilterCategories,
  matchFunction: userMatches,
  summaryKeyGenerator: (businessId, params) => keyToString(usersKeys.summary(businessId, params)),
  store,
  scopeFunction: scopeByBusiness
})

// 📊 Estatísticas Dinâmicas dos Usuários
const usersStats = computed(() => {
  const allUsers = Array.from(records.value.values())

  // Filtrar usuários pelo business atual
  const businessUsers = allUsers.filter(user => {
    // Verificar diferentes possíveis estruturas de business_id
    return user.business_id === businessId.value ||
           user.businessId === businessId.value ||
           user.membership?.business_id === businessId.value
  })

  const ativos = businessUsers.filter(user => user.is_active !== false).length
  const inativos = businessUsers.filter(user => user.is_active === false).length

  // Verificar roles em diferentes campos possíveis
  const profissionais = businessUsers.filter(user => {
    const role = user.role || user.membership?.role || ''
    return typeof role === 'string' && (
      role.toLowerCase().includes('profissional') ||
      role.toLowerCase().includes('professional')
    )
  }).length

  const recepcionistas = businessUsers.filter(user => {
    const role = user.role || user.membership?.role || ''
    return typeof role === 'string' && (
      role.toLowerCase().includes('recepcionista') ||
      role.toLowerCase().includes('receptionist')
    )
  }).length

  return {
    ativos,
    inativos,
    profissionais,
    recepcionistas,
    total: businessUsers.length
  }
})

const handleEditUser = (user: User) => {
  // Atualiza editingEntity local (para v-model)
  editingEntity.value = user

  // Abre o modal (que vai atualizar o editingEntity global via useModal)
  entityIndexPageRef.value?.openEditModal(user)
}

const removeMutation = useRemoveUser()

const handleDeleteUser = async (user: User) => {
  const id = Number(user?.id ?? 0)
  if (!id) return

  try {
    await removeMutation.mutateAsync(id)

    // A mutation já atualiza o catálogo automaticamente
    // Força sincronização para garantir dados atualizados
    await onSyncNow()
  } catch (error) {
    // As notificações de erro já são tratadas no onError do mutation
    console.error('Erro ao excluir usuário:', error)
  }
}

</script>

<style scoped>
.settings-header-select :deep(.ant-select-selector) {
  padding-left: 28px !important;
  height: 32px !important;
}
.settings-header-select :deep(.ant-select-item-option-content) {
  display: flex;
  align-items: center;
  gap: 8px;
}
:deep(.ant-tabs-tab-active) {
  background: rgba(255,255,255,0.1) !important;

  border-top-width: 1px !important;
  border-top-color: #CCC !important;

  border-left-width: 2px !important;
  border-left-color: #CCC !important;

  border-right-width: 2px !important;
  border-right-color: #CCC !important;

  margin-left: 5px !important;
  margin-right: 5px !important;
}
</style>
