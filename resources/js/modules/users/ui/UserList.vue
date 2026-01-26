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
      <ListEntityItem :initials="u.initials || (u.name?.slice(0,2)?.toUpperCase())" :title="u.full_name || u.name" :subtitle="formatSubtitle(u)" />
    </template>
    <template #item-actions-prefix="{ item: u }">
      <span 
        class="px-2 py-1 rounded-md text-xs font-medium mr-1 whitespace-nowrap"
        :style="{
          backgroundColor: (resolveStatus(u).color || '#6b7280') + '20',
          color: resolveStatus(u).color || '#6b7280'
        }"
      >
        {{ resolveStatus(u).label }}
      </span>
    </template>
    <template #item-actions="{ item: u }">
      <!-- Slot de ações extras (vazio) -->
    </template>
    <template #item-expanded="{ item: u }">
      <UserListExpandedCard :user="u" />
    </template>
  </ListCard>
</template>

<script setup>
import { logger } from '@/utils/logger'
import ListCard                         from '@components/lists/ListCard.vue'
import ListEntityItem                   from '@components/lists/ListEntityItem.vue'
import UserListExpanded                 from './UserListExpanded.vue'
import { ref, computed }                from 'vue'
import { useListUsers }                 from '../data/queries'
import { useUsersCatalog }              from '../catalog/users.store'
import { storeToRefs }                  from 'pinia'
import { watch }                        from 'vue'
import { useFilteredPagedList }         from '@common/lists/useFilteredPagedList'
import { userMatches, scopeByBusiness, userMatchesFilters } from '../utils/filter'
import { useI18n } from 'vue-i18n'

import { useUserStatusOptions }         from '../data/lookups'

const props = defineProps({
  businessId: { type: Number, required: true },
  search: { type: String, default: '' },
  searchLive: { type: String, default: '' },
  page: { type: Number, default: 1 },
  per_page: { type: Number, default: 10 },
  filters: { type: Object, default: () => ({}) }
})

const emit = defineEmits(['edit-click', 'delete-click', 'view-click', 'dashboard-click', 'update:meta'])
const expanded = ref({})
const { t } = useI18n()

// Lookups dinâmicos
const userStatusOptions = useUserStatusOptions('value')

const editClick = (u) => emit('edit-click', u)
const deleteClick = (u) => emit('delete-click', u)
const viewClick = (u) => emit('view-click', u)
const dashboardClick = (u) => emit('dashboard-click', u)

const formatSubtitle = (u) => {
  const parts = [u.role || t('common.user'), u.email, u.phone].filter(Boolean)
  return parts.join(' • ')
}

// Obtém o status do usuário com fallback para is_active
const getUserStatus = (u) => {
  // Primeiro tenta membership.status
  if (u.membership?.status) return u.membership.status
  // Fallback: usa is_active para determinar
  if (u.is_active === true) return 'active'
  if (u.is_active === false) return 'inactive'
  // Último fallback
  return 'active'
}

const resolveStatus = (u) => {
  const statusKey = getUserStatus(u)
  const options = userStatusOptions.data?.value || []
  const found = options.find(o => String(o.value) === String(statusKey))
  
  if (found) {
    // Se encontrou no lookup mas sem cor (ou cor default), força cores padrão para status conhecidos
    if (!found.color || found.color === '#6b7280') {
      const val = String(found.value).toLowerCase()
      if (['active', 'ativo', 'published'].includes(val)) return { ...found, color: '#22c55e' } // green-500
      if (['inactive', 'inativo', 'suspended'].includes(val)) return { ...found, color: '#ef4444' } // red-500
      if (['pending', 'pendente'].includes(val)) return { ...found, color: '#f59e0b' } // amber-500
    }
    return found
  }
  
  // Fallback se não encontrar no lookup (ex: status antigo ou não mapeado)
  const defaultColors = {
    active: '#22c55e', // green-500
    inactive: '#ef4444', // red-500
    pending: '#f59e0b' // amber-500
  }
  
  return { 
    label: statusKey === 'active' ? t('common.active') : (statusKey === 'inactive' ? t('common.inactive') : statusKey), 
    color: defaultColors[statusKey] || '#6b7280', // gray-500
    value: statusKey
  }
}

const params = computed(() => ({ search: props.search, page: props.page, per_page: props.per_page, filters: props.filters }))
const query = useListUsers(props.businessId, params)
const store = useUsersCatalog()
const { records } = storeToRefs(store)

const hasFilters = computed(() => {
  const f = props.filters || {}
  return Object.values(f).some((v) => {
    if (Array.isArray(v)) return v.length > 0
    if (typeof v === 'object' && v) return !!(v.start || v.end)
    return !!v
  })
})

const matchFn = (u, term) => {
  const effectiveTerm = term === '__filters__' ? '' : term
  const matchesSearch = effectiveTerm ? userMatches(u, effectiveTerm) : true
  const matchesFilters = userMatchesFilters(u, props.filters)
  return matchesSearch && matchesFilters
}

const { items, meta } = useFilteredPagedList(records, {
  businessIdRef: computed(() => props.businessId),
  searchRef: computed(() => props.searchLive || props.search || (hasFilters.value ? '__filters__' : '')),
  pageRef: computed(() => props.page),
  perPageRef: computed(() => props.per_page),
  matchFn,
  scopeFn: (arr, bid) => scopeByBusiness(arr, bid)
})

// Emitir meta para o componente pai para sincronizar paginação
watch(meta, (newMeta) => {
  emit('update:meta', newMeta)
}, { deep: true, immediate: true })

watch([() => props.businessId, params], () => { try { query.refetch?.() } catch {} }, { immediate: true })
</script>
