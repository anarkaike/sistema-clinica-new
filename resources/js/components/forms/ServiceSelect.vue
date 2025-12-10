<template>
  <div class="space-y-2">
    <input v-model="search" class="w-full h-10 rounded border border-neutral-300 px-3" :placeholder="t('services.searchPlaceholder')" />
    <select v-model="val" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3">
      <option value="0">{{ t('services.selectService') }}</option>
      <option v-for="s in options" :key="s.id" :value="s.id">{{ s.name }} ({{ s.code }})</option>
    </select>
    <div class="flex items-center gap-2 text-xs text-neutral-600">
      <button class="px-2 py-1 border rounded" :disabled="page<=1" @click="page--">{{ t('pagination.prev') }}</button>
      <span>{{ t('pagination.page') }} {{ page }} {{ t('pagination.of') }} {{ pages }}</span>
      <button class="px-2 py-1 border rounded" :disabled="page>=pages" @click="page++">{{ t('pagination.next') }}</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useDebounceFn } from '../../common/utils/debounce'
import { useServicesCatalog } from '../../modules/services/catalog/services.store'
import { storeToRefs } from 'pinia'
import { pinia } from '../../stores'
import { useFilteredPagedList } from '../../common/lists/useFilteredPagedList'
import { serviceMatches, scopeByBusiness } from '../../modules/services/utils/filter'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()

const props = defineProps<{ businessId: number; modelValue: number }>()
const emit = defineEmits(['update:modelValue'])
const search = ref('')
const page = ref(1)
const perPage = ref(10)
const debounced = useDebounceFn((val: string) => { search.value = val; page.value = 1 }, 400)
watch(search, (v) => { debounced(v) })
const store = useServicesCatalog(pinia)
const { records } = storeToRefs(store)
const businessIdRef = computed(() => props.businessId)
const { items, meta } = useFilteredPagedList(records, { businessIdRef, searchRef: search, pageRef: page, perPageRef: perPage, matchFn: serviceMatches, scopeFn: (arr, bid) => scopeByBusiness(arr, bid) })
const options = computed(() => items.value || [])
const pages = computed(() => Math.max(1, Math.ceil((meta.value?.total || 0) / (meta.value?.per_page || perPage.value))))
const val = ref<number>(props.modelValue || 0)
watch(val, (v) => emit('update:modelValue', Number(v || 0)))
watch(() => props.modelValue, (v) => { if (Number(v || 0) !== Number(val.value || 0)) val.value = Number(v || 0) })
</script>
