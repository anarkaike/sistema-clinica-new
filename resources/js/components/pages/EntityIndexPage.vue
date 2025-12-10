<template>
  <AppShell>
    <div class="space-y-4">
      <PageHeader :title="title" :subtitle="subtitle">
        <template #actions>
          <slot name="header-actions" />
          <GlobalButton :disabled="syncing" @click="onSyncNow" :label="syncLabel" icon="RefreshCcw" />
        </template>
      </PageHeader>

      <Card>
        <div class="flex items-center gap-2">
          <div class="flex-1 h-11 rounded-xl bg-white border border-neutral-200 shadow-sm px-4 text-sm flex items-center gap-2">
            <Search class="w-4 h-4 text-neutral-500" />
            <input v-model="searchInput" class="flex-1 bg-transparent outline-none placeholder:text-neutral-500" :placeholder="computedSearchPlaceholder" />
          </div>
          <slot name="toolbar" />
        </div>

        <slot :search="search" :searchLive="searchInput" :page="page" :per_page="pageSize" :filters="filters" />

        <PaginationBar v-model:page="page" v-model:pageSize="pageSize" :pages="pages">
          <template #extra>
            <span class="text-xs text-neutral-500">{{ computedLastSyncText }}: {{ lastSyncLabel }}</span>
          </template>
        </PaginationBar>
      </Card>
    </div>
  </AppShell>
</template>

<script setup lang="ts">
import AppShell from '@components/layout/AppShell.vue'
import PageHeader from '@components/layout/PageHeader.vue'
import GlobalButton from '@components/ui/buttons/GlobalButton.vue'
import Card from '@components/ui/Card.vue'
import PaginationBar from '@components/ui/PaginationBar.vue'
import { Search } from 'lucide-vue-next'
import { ref, watch, type PropType } from 'vue'
import { useDebounceFn } from '../../common/utils/debounce'
import { useI18n } from 'vue-i18n'

const props = defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
  pages: { type: Number, required: true },
  lastSyncLabel: { type: String, default: '' },
  lastSyncText: { type: String, default: '' },
  syncing: { type: Boolean, default: false },
  onSyncNow: { type: Function as PropType<() => void>, required: true },
  searchPlaceholder: { type: String, default: '' },
  syncLabel: { type: String, default: '' },
  search: { type: String, default: '' },
  page: { type: Number, default: 1 },
  pageSize: { type: Number, default: 10 },
  filters: { type: Object as () => Record<string, any>, default: () => ({}) },
})

const emit = defineEmits(['update:search', 'update:page', 'update:pageSize', 'update:filters'])

const searchInput = ref(props.search)
const updateSearch = useDebounceFn((val: string) => { emit('update:search', val); emit('update:page', 1) }, 800)
watch(searchInput, (val) => { updateSearch(val) })
watch(() => props.page, () => { updateSearch.cancel() })
watch(() => props.filters, () => { updateSearch.cancel() }, { deep: true })

const page = ref(props.page)
const pageSize = ref(props.pageSize)
const filters = ref(props.filters)
watch(page, (val) => emit('update:page', val))
watch(pageSize, (val) => emit('update:pageSize', val))
watch(filters, (val) => emit('update:filters', val), { deep: true })
</script>
const { t } = useI18n()
const computedSearchPlaceholder = (props.searchPlaceholder && props.searchPlaceholder.length) ? props.searchPlaceholder : t('common.searchPlaceholder')
const computedLastSyncText = (props.lastSyncText && props.lastSyncText.length) ? props.lastSyncText : t('common.lastSync')
