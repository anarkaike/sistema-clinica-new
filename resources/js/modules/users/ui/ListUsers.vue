<template>
  <ListCard
    :items="items"
    key-field="id"
    v-model:expandedMap="expanded"
    :showEditButton="true"
    :showDeleteButton="true"
    :disableAnimation="true"
    :emptyState="{ title: t('users.empty.title', 'Nenhum usuário encontrado'), description: t('users.empty.description', 'Tente ajustar os filtros ou adicionar um novo usuário.'), icon: 'Users' }"
    @edit-click="editClick"
    @delete-click="deleteClick"
    @view-click="viewClick"
    @dashboard-click="dashboardClick"
  >
    <template #item="{ item: u }">
      <ListEntityItem :initials="u.initials || (u.name?.slice(0,2)?.toUpperCase())" :title="u.name" :subtitle="formatSubtitle(u)" />
    </template>
    <template #item-expanded="{ item: u }">
      <UserExpandedCard :user="u" />
    </template>
  </ListCard>
</template>

<script setup>
import { logger } from '@/utils/logger'
import ListCard                         from '@components/lists/ListCard.vue'
import ListEntityItem                   from '@components/lists/ListEntityItem.vue'
import UserExpandedCard                 from './UserExpandedCard.vue'
import { ref, computed }                from 'vue'
import { useListUsers }                 from '../data/queries'
import { useUsersCatalog }              from '../catalog/users.store'
import { storeToRefs }                  from 'pinia'
import { watch }                        from 'vue'
import { useFilteredPagedList }         from '@common/lists/useFilteredPagedList'
import { userMatches, scopeByBusiness } from '../utils/filter'
import { useI18n } from 'vue-i18n'

const props = defineProps({
  businessId: { type: Number, required: true },
  search: { type: String, default: '' },
  searchLive: { type: String, default: '' },
  page: { type: Number, default: 1 },
  per_page: { type: Number, default: 10 },
  filters: { type: Object, default: () => ({}) }
})

const emit = defineEmits(['edit-click', 'delete-click', 'view-click', 'dashboard-click'])
const expanded = ref({})
const { t } = useI18n()

const editClick = (u) => emit('edit-click', u)
const deleteClick = (u) => emit('delete-click', u)
const viewClick = (u) => emit('view-click', u)
const dashboardClick = (u) => emit('dashboard-click', u)

const formatSubtitle = (u) => {
  const parts = [u.role || t('common.user'), u.email, u.phone].filter(Boolean)
  return parts.join(' • ')
}

const params = computed(() => ({ search: props.search, page: props.page, per_page: props.per_page, filters: props.filters }))
const query = useListUsers(props.businessId, params)
const store = useUsersCatalog()
const { records } = storeToRefs(store)
const { items } = useFilteredPagedList(records, {
  businessIdRef: computed(() => props.businessId),
  searchRef: computed(() => props.searchLive),
  pageRef: computed(() => props.page),
  perPageRef: computed(() => props.per_page),
  matchFn: userMatches,
  scopeFn: (arr, bid) => scopeByBusiness(arr, bid)
})

watch(() => props.businessId, (bid) => {
  logger.log('[ListUsers] businessId changed:', bid)
}, { immediate: true })

watch(items, (list) => {
  logger.log('[ListUsers] items updated:', list.length)
}, { immediate: true, deep: true })

watch([() => props.businessId, params], () => { try { query.refetch?.() } catch {} }, { immediate: true })
</script>
