<template>
  <div>
    <ListCard :items="items" key-field="id" v-model:expandedMap="expanded">
      <template #item="{ item: p }">
        <div class="flex items-center gap-3">
          <div class="h-10 w-10 rounded-full bg-neutral-200 flex items-center justify-center border border-neutral-300">
            {{ (p.name?.slice(0,2)?.toUpperCase()) }}
          </div>
          <div class="flex-1">
            <div class="font-bold">{{ p.name }}</div>
            <div class="text-sm text-neutral-600 mt-1">{{ p.email }} • {{ p.phone }}</div>
          </div>
        </div>
      </template>
    </ListCard>
  </div>
</template>

<script setup>
import ListCard from '@components/lists/ListCard.vue'
import { ref, computed, watch } from 'vue'
import { useListPatients } from '../data/queries'
import { usePatientsCatalog } from '../catalog/patients.store'
import { storeToRefs } from 'pinia'
import { pinia } from '../../../stores'
import { useFilteredPagedList } from '../../../common/lists/useFilteredPagedList'
import { patientsKeys } from '../data/keys'

const props = defineProps({
  businessId: { type: Number, required: true },
  search: { type: String, default: '' },
  searchLive: { type: String, default: '' },
  page: { type: Number, default: 1 },
  per_page: { type: Number, default: 10 },
  filters: { type: Object, default: () => ({}) }
})

const expanded = ref({})
const params = computed(() => ({ search: props.search, page: props.page, per_page: props.per_page, filters: props.filters }))
const query = useListPatients(props.businessId, params)
const store = usePatientsCatalog(pinia)
const { records } = storeToRefs(store)
const { items } = useFilteredPagedList(records, { businessIdRef: computed(() => props.businessId), searchRef: computed(() => props.searchLive), pageRef: computed(() => props.page), perPageRef: computed(() => props.per_page), matchFn: (e, t) => {
  const term = String(t || '').toLowerCase(); if (!term) return true
  const name = String(e?.name || '').toLowerCase()
  const email = String(e?.email || '').toLowerCase()
  const phone = String(e?.phone || '').toLowerCase()
  return name.includes(term) || email.includes(term) || phone.includes(term)
}, scopeFn: (arr) => arr })

watch([() => props.businessId, params], () => { try { query.refetch?.() } catch {} }, { immediate: true })
</script>
