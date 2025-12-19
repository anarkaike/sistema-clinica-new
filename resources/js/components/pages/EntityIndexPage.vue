<template>
  <AppShell
    title-icon="LayoutDashboard"
    :title="t('users.title')"
    :subtitle="t('users.subtitle')"
    :title-page="t('users.titlePage')"
    :subtitle-page="t('users.subtitlePage')"
    class="card-container"
    :useGridLayout="true" 
    :layoutDensity="mobileView"
    :footerInfos="[
      { label: t('common.footerStats.appointmentTotal', { count: 200 }), value: 'appointment_total', props: { class: '!text-blue-500 !bg-blue-80' } },
      { label: t('common.footerStats.confirmedTotal', { count: 150 }), value: 'appointment_confirmed', props: { class: '!text-green-500 !bg-green-50' } },
      { label: t('common.footerStats.noShowTotal', { count: 45 }), value: 'appointment_no-show', props: { class: '!text-amber-500 !bg-amber-50' } },
      { label: t('common.footerStats.canceledTotal', { count: 5 }), value: 'appointment_canceled', props: { class: '!text-orange-500 !bg-orange-50' } }
    ]"
    >
    <template #header-actions>
      <GlobalButton :disabled="syncing" @click="onSyncNow" :label="(syncLabel && syncLabel.length) ? syncLabel : t('common.sync')" icon="RefreshCcw" />
    </template>
    <template #body-content>

      <Card class="col-span-12">
        <div class="flex items-center gap-2">
          <FieldInput
            v-model:value="searchInput"
            iconLeft="Search"
            :placeholder="(searchPlaceholder && searchPlaceholder.length) ? searchPlaceholder : t('common.searchPlaceholder')"
            class="flex-1"
          />
          <slot name="toolbar" />
        </div>
      </Card>

      <Card class="col-span-12">
        <div class="mt-1">
          <slot :search="search" :searchLive="searchInput" :page="page" :per_page="pageSize" :filters="filters" />
        </div>

        <PaginationBar class="mt-3 px-2" v-model:page="page" v-model:pageSize="pageSize" :pages="pages">
          <template #extra>
            <span class="text-xs text-neutral-500">{{ (lastSyncText && lastSyncText.length) ? lastSyncText : t('common.lastSync') }}: {{ lastSyncLabel }}</span>
          </template>
        </PaginationBar>
      </Card>
    </template>
    <template #footer-content>

    </template>
  </AppShell>
</template>

<script setup lang="ts">
import AppShell from '@components/layout/AppShell.vue'
import GlobalButton from '@components/ui/buttons/GlobalButton.vue'
import Card from '@components/ui/Card.vue'
import PaginationBar from '@components/ui/PaginationBar.vue'
import FieldInput from '@components/forms/FieldInput.vue'
import { ref, watch, type PropType } from 'vue'
import { useDebounceFn } from '../../common/utils/debounce'
import { useI18n } from 'vue-i18n'
import { useLayoutDensity } from '@/composables/layoutDensity'

const { density: mobileView, toggle } = useLayoutDensity('ui:dashboardLayoutDensity', 'normal')

const { t } = useI18n()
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
