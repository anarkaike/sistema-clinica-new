<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useUserProfessionalsCatalog } from '../catalog/user_professionals.store'
import { userProfessionalsKeys } from '../data/keys'
import { useListUserProfessionals } from '../data/queries'
import { useFilteredPagedList } from '../../../common/filtered_paged_list/filteredPagedList'
import ListCard from '../../../common/components/list_card/ListCard.vue'
import ListEntityItem from '../../../common/components/list_card/ListEntityItem.vue'
import type { UserProfessional } from '../domain/model'
import { useAuthStore } from '../../auth/auth.store'
import { userProfessionalMatches, scopeByBusiness } from '../utils/filter'
import { storeToRefs } from 'pinia'
import { pinia } from '../../../stores'
import { watch } from 'vue'

const props = defineProps({
  businessId: { type: Number, required: true },
  search: { type: String, default: '' },
  searchLive: { type: String, default: '' },
  page: { type: Number, default: 1 },
  per_page: { type: Number, default: 10 },
  filters: { type: Object, default: () => ({}) }
})

const emit = defineEmits(['edit-click', 'delete-click', 'view-click', 'dashboard-click'])
const editClick = (u: UserProfessional) => emit('edit-click', u)
const deleteClick = (u: UserProfessional) => emit('delete-click', u)
const viewClick = (u: UserProfessional) => emit('view-click', u)
const dashboardClick = (u: UserProfessional) => emit('dashboard-click', u)

const { t } = useI18n()
const auth = useAuthStore()
const catalog = useUserProfessionalsCatalog()
const expanded = ref<Record<string, boolean>>({})

const formatSubtitle = (userProfessional: UserProfessional) => {
  const parts = [userProfessional.email, userProfessional.phone, userProfessional.specialization, userProfessional.license_number].filter(Boolean)
  if (userProfessional.bio) {
    parts.push(userProfessional.bio.substring(0, 50) + '...') // Display first 50 chars of bio
  }
  return parts.join(' • ')
}

const params = computed(() => ({ search: props.search, page: props.page, per_page: props.per_page, filters: props.filters }))
const query = useListUserProfessionals(props.businessId, params)
const store = useUserProfessionalsCatalog(pinia)
const { records } = storeToRefs(store)
const { items } = useFilteredPagedList(records, {
  businessIdRef: computed(() => props.businessId),
  searchRef: computed(() => props.searchLive),
  pageRef: computed(() => props.page),
  perPageRef: computed(() => props.per_page),
  matchFn: userProfessionalMatches,
  scopeFn: (arr, bid) => scopeByBusiness(arr, bid)
})

watch([() => props.businessId, params], () => { try { query.refetch?.() } catch {} }, { immediate: true })</script>

<template>
  <ListCard :items="items" key-field="user_professional_id" v-model:expandedMap="expanded" @edit-click="editClick" @delete-click="deleteClick">
    <template #item="{ item: userProfessional }">
      <ListEntityItem :initials="userProfessional.initials" :title="userProfessional.name" :subtitle="formatSubtitle(userProfessional)" />
    </template>
  </ListCard>
</template>
