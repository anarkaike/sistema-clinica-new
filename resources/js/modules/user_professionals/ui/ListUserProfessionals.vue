<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useUserProfessionalsCatalog } from '../catalog/user_professionals.store'
import { useListUserProfessionals } from '../data/queries'
import { useFilteredPagedList } from '../../../common/lists/useFilteredPagedList'
import ListCard from '../../../components/lists/ListCard.vue'
import ListEntityItem from '../../../components/lists/ListEntityItem.vue'
import type { UserProfessional } from '../domain/model'

import { userProfessionalMatches, scopeByBusiness } from '../utils/filter'
import { storeToRefs } from 'pinia'
import { pinia } from '../../../stores'

const props = defineProps({
  businessId: { type: Number, required: true },
  search: { type: String, default: '' },
  searchLive: { type: String, default: '' },
  page: { type: Number, default: 1 },
  per_page: { type: Number, default: 10 },
  filters: { type: Object, default: () => ({}) }
})

const emit = defineEmits(['edit-click', 'delete-click'])
const editClick = (u: UserProfessional) => emit('edit-click', u)
const deleteClick = (u: UserProfessional) => emit('delete-click', u)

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
const { items } = useFilteredPagedList<UserProfessional>(records, {
  businessIdRef: computed(() => props.businessId),
  searchRef: computed(() => props.searchLive),
  pageRef: computed(() => props.page),
  perPageRef: computed(() => props.per_page),
  matchFn: userProfessionalMatches,
  scopeFn: (arr, bid) => scopeByBusiness(arr, bid)
})

watch([() => props.businessId, params], () => { try { query.refetch?.() } catch {} }, { immediate: true })
</script>

<template>
  <ListCard :items="items" key-field="user_professional_id" v-model:expandedMap="expanded" @edit-click="editClick" @delete-click="deleteClick">
    <template #item="{ item: userProfessional }">
      <ListEntityItem :initials="userProfessional.initials" :title="userProfessional.name" :subtitle="formatSubtitle(userProfessional)" />
    </template>
  </ListCard>
</template>
