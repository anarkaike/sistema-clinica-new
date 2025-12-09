<template>
  <div>
    <ListCard :items="items" key-field="id" v-model:expandedMap="expanded">
      <template #item="{ item: u }">
        <div class="flex items-center gap-3">
          <div class="h-10 w-10 rounded-full bg-neutral-200 flex items-center justify-center border border-neutral-300">
            {{ u.initials || (u.name?.slice(0,2)?.toUpperCase()) }}
          </div>
          <div class="flex-1">
            <div class="flex items-center gap-2">
              <div class="font-bold">{{ u.name }}</div>
              <Badge variant="outline">{{ u.role || 'Usuário' }}</Badge>
            </div>
            <div class="flex items-center gap-5 text-sm text-neutral-600 mt-1">
              <span class="flex items-center gap-1"><Mail class="w-3 h-3" />{{ u.email }}</span>
              <span class="flex items-center gap-1" v-if="u.phone"><Phone class="w-3 h-3" />{{ u.phone }}</span>
            </div>
          </div>
        </div>
      </template>
    </ListCard>
  </div>
</template>

<script setup>
import ListCard from '@components/lists/ListCard.vue'
import Badge from '@components/ui/Badge.vue'
import { Mail, Phone } from 'lucide-vue-next'
import { ref, computed } from 'vue'
import { useListUsers } from '../data/queries'
import { useUsersCatalog } from '../catalog/users.store'
import { storeToRefs } from 'pinia'
import { pinia } from '../../../stores'
import { usersKeys } from '../data/keys'
import { watch, onMounted } from 'vue'
import { useFilteredPagedList } from '../../../common/lists/useFilteredPagedList'
import { userMatches, scopeByBusiness } from '../utils/filter'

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
const query = useListUsers(props.businessId, params)
const store = useUsersCatalog(pinia)
const { records } = storeToRefs(store)
const { items } = useFilteredPagedList(records, {
  businessIdRef: computed(() => props.businessId),
  searchRef: computed(() => props.searchLive),
  pageRef: computed(() => props.page),
  perPageRef: computed(() => props.per_page),
  matchFn: userMatches,
  scopeFn: (arr, bid) => scopeByBusiness(arr, bid)
})


watch([() => props.businessId, params], () => { try { query.refetch?.() } catch {} }, { immediate: true })
</script>
