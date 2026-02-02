<template>
  <EntityIndexPage
    data-cy="users-page" ref="entityIndexPageRef" :formModalEditSubtitle="t('users.editingUser')" :createButtonLabel="t('users.newUser')"
    :title="t('users.title')" :subtitle="t('users.subtitle')" :title-page="t('users.titlePage')" :subtitle-page="t('users.subtitlePage')" :pages="pages"
    :lastSyncLabel="lastSyncLabel" :lastSyncText="t('common.lastSync')" :syncing="syncing" :onSyncNow="onSyncNow" :searchPlaceholder="t('users.searchPlaceholder')"
    v-model:search="search" v-model:page="page" v-model:pageSize="pageSize" v-model:filters="filters" v-model:editingEntity="editingEntity"
    :formComponent="UserFormRaw" :formModalTitle="t('users.newUser')" :formModalSubtitle="t('components.modals.quickRegister')" :formModalEditTitle="t('users.editUser')"
  >
    <template #header-actions>
      <FiltersButton 
        data-cy="filters-button" :categories="userFilterCategories" v-model:modelValue="filters" :searchInput="search" 
        @update:searchInput="(val) => { search = val; page = 1 }" :persistInUrl="true" paramPrefix="uf" :counts="filterCounts" 
      />
    </template>
    <template #pre-body-content>
      <StatCard 
        class="col-span-12 md:col-span-3" :title="`${usersStats.ativos} usuários ativos`" delta-sufix=" usuários inativos" 
        :delta="0" icon="CircleDollarSign" variant="sky" variantStyle="soft" :value="usersStats.inativos" 
      />
      <StatCard 
        class="col-span-12 md:col-span-3" title="Usuários Inativos" delta-sufix=" usuários inativos" 
        :value="usersStats.inativos" :delta="0" icon="CircleDollarSign" variant="sky" variantStyle="soft" 
      />
      <StatCard 
        class="col-span-12 md:col-span-3" title="Profissionais" delta-sufix=" usuários inativos" 
        :value="usersStats.profissionais" :delta="0" icon="CircleDollarSign" variant="sky" variantStyle="soft" 
      />
      <StatCard 
        class="col-span-12 md:col-span-3" title="Recepcionistas" delta-sufix=" usuários inativos" 
        :value="usersStats.recepcionistas" :delta="0" icon="CircleDollarSign" variant="sky" variantStyle="soft" 
      />
    </template>
    <template #default="{ search, searchLive, page, per_page, filters }">
      <div class="card-lg" data-cy="users-list-wrapper">
        <UserList 
          :businessId="businessId" :search="search" :searchLive="searchLive" :page="page" :per_page="per_page" 
          :filters="filters" @edit-click="handleEditUser" @delete-click="handleDeleteUser" @update:meta="listMeta = $event" 
        />
      </div>
    </template>
  </EntityIndexPage>
</template>

<script setup lang="ts">
import { logger }                         from '@/utils/logger'
import EntityIndexPage                    from '@components/pages/EntityIndexPage.vue'
import FiltersButton                      from '@components/ui/buttons/FiltersButton'
import StatCard                           from '@components/ui/StatCard.vue'
import UserList                           from '@modules/users/ui/UserList.vue'
import { ref, markRaw }                   from 'vue'
import { useI18n }                        from 'vue-i18n'
import { useAuthStore }                   from '@stores/auth'
import { pinia }                          from '@/stores'
import { useUsersCatalog }                from '@modules/users/catalog/users.store'
import { userMatches, scopeByBusiness }   from '@modules/users/utils/filter'
import { usersKeys, keyToString }         from '@modules/users/data/keys'
import { resyncStale }                    from '@modules/users/data/queries'
import UserForm                           from '@modules/users/ui/UserForm.vue'
import type { User }                      from '@modules/users/domain/model'
import { useUserFilters }                 from '@/modules/users/composables/useUserFilters'
import { useRemoveUser }                  from '@modules/users/data/queries'
import { computed }                       from 'vue'
import { useEntityPage }                  from '@common/lists/useEntityPage'

const { t }                               = useI18n()
const entityIndexPageRef                  = ref<InstanceType<typeof EntityIndexPage> | null>(null)
const auth                                = useAuthStore(pinia)
const syncing                             = ref(false)
const store                               = useUsersCatalog(pinia)
const businessIdRef                       = computed(() => Number(auth?.user?.business_id || 0))
const userFilterCategories                = useUserFilters({ businessId: businessIdRef })
const UserFormRaw                         = markRaw(UserForm)
const {
  businessId,
  search,
  page,
  pageSize,
  filters,
  editingEntity,
  records,
  pages: pagesFromServer,
  lastSyncLabel,
  onSyncNow,
  filterCounts
} = useEntityPage<User>({
  store,
  keys: usersKeys,
  resyncFn: resyncStale,
  matchFn: userMatches,
  scopeFn: scopeByBusiness,
  filterCategories: userFilterCategories,
  keyToString
})

const listMeta = ref({ total: 0, per_page: 10, total_pages: 1 })
const pages = computed(() => listMeta.value?.total_pages || pagesFromServer.value)

// 📊 Estatísticas Dinâmicas dos Usuários
const usersStats = computed(() => {
  const allUsers = Array.from(records.value.values())

  const businessUsers = allUsers.filter(user => {
    return user.business_id === businessId.value ||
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
    logger.error('Erro ao excluir usuário:', error)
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
