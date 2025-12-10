<template>
  <div>
    <ListCard :items="items" key-field="id" v-model:expandedMap="expanded">
      <template #item="{ item: r }">
        <div class="flex items-center gap-3">
          <div class="h-10 w-10 rounded-full bg-neutral-200 flex items-center justify-center border border-neutral-300">
            {{ (r.role_name?.slice(0,2)?.toUpperCase()) }}
          </div>
          <div class="flex-1">
            <div class="flex items-center gap-2">
              <div class="font-bold">{{ r.role_name }}</div>
              <Badge variant="outline">{{ r.slug }}</Badge>
            </div>
            <div class="text-sm text-neutral-600 mt-1" v-if="r.description">{{ r.description }}</div>
            <div class="mt-2">
              <button class="px-2 py-1 text-xs rounded border border-neutral-300 hover:bg-neutral-100" @click="onEdit(r.id)">Editar</button>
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
import { ref, computed, watch } from 'vue'
import { useListRoles } from '../data/queries'
import { useRolesCatalog } from '../catalog/roles.store'
import { storeToRefs } from 'pinia'
import { pinia } from '../../../stores'
import { roleMatches, scopeGlobal } from '../utils/filter'
import { useFilteredPagedList } from '../../../common/lists/useFilteredPagedList'
import { router } from '@inertiajs/vue3'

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
const query = useListRoles(props.businessId, params)
const store = useRolesCatalog(pinia)
const { records } = storeToRefs(store)
const { items } = useFilteredPagedList(records, {
  businessIdRef: computed(() => props.businessId),
  searchRef: computed(() => props.searchLive),
  pageRef: computed(() => props.page),
  perPageRef: computed(() => props.per_page),
  matchFn: roleMatches,
  scopeFn: (arr) => scopeGlobal(arr, 0)
})

watch([() => props.businessId, params], () => { try { query.refetch?.() } catch {} }, { immediate: true })

function onEdit(id){ router.visit(`/roles/${id}/edit`) }
</script>
