<template>
  <AppShell
    class="card-container"
    v-bind="$attrs" 
    :useGridLayout="true"
    :layoutDensity="mobileView"
    :footerInfos="[
      { label: '100 totais', value: 'appointment_total', props: { class: '!text-blue-500 !bg-blue-80' } },
      { label: '20 frequentes', value: 'appointment_confirmed', props: { class: '!text-green-500 !bg-green-50' } },
      { label: '5 inativos', value: 'appointment_no-show', props: { class: '!text-amber-500 !bg-amber-50' } },
      { label: '2 excluídos', value: 'appointment_canceled', props: { class: '!text-orange-500 !bg-orange-50' } }
    ]"
    >

    <template #header-actions>
      <slot name="header-actions" />
      <CreateUpdateButton v-if="props.formComponent" :label="props.createButtonLabel" icon="Plus" @click="openFormModal()" />
    </template>
    <template #body-content>
      <Card class="col-span-12">
        <div class="mt-1">
          <slot :search="search" :searchLive="searchInput" :page="page" :per_page="pageSize" :filters="filters" />
        </div>

        <PaginationBar class="mt-3 px-2" v-model:page="page" v-model:pageSize="pageSize" :pages="pages">
          <template #extra>
            <div class="flex gap-2 items-center">
              <LoadingOutlined v-if="syncing" class="w-5 h-5" />
              <RefreshCcw v-else @click="onSyncNow" class="w-5 h-5" v-tooltip="(syncLabel && syncLabel.length) ? syncLabel : t('common.sync')" />
              <span class="text-xs text-neutral-500">{{ (lastSyncText && lastSyncText.length) ? lastSyncText : t('common.lastSync') }}: {{ lastSyncLabel }}</span>
            </div>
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
import Card from '@components/ui/Card.vue'
import PaginationBar from '@components/ui/PaginationBar.vue'
import { ref, watch, type PropType, type Component } from 'vue'
import { useDebounceFn } from '../../common/utils/debounce'
import { useI18n } from 'vue-i18n'
import { useLayoutDensity } from '@/composables/layoutDensity'
import { LoadingOutlined } from '@ant-design/icons-vue'
import { RefreshCcw } from 'lucide-vue-next'
import { useModal } from '@/composables/useModal'
import CreateUpdateButton from '@/components/ui/buttons/CreateUpdateButton.vue'
import GlobalButton from '@/components/ui/buttons/GlobalButton.vue'
import PrintDropdownButton from '@/components/ui/buttons/PrintDropdownButton.vue'
import SendDropdownButton from '@/components/ui/buttons/SendDropdownButton.vue'

const { density: mobileView, toggle } = useLayoutDensity('ui:dashboardLayoutDensity', 'normal')

const { t } = useI18n()
const { openModal, closeModal } = useModal()

const openFormModal = () => {
  if (!props.formComponent) return
  openModal({
    component: props.formComponent,
    title: props.formModalTitle,
    subtitle: props.formModalSubtitle,
    variant: props.formModalVariant,
    placement: props.formModalPlacement,
    icon: props.formModalIcon,
    size: props.formModalSize,
    headerActions: [
      {
        component: PrintDropdownButton,
        props: {
          appearance: 'ghost',
        }
      },
      {
        component: SendDropdownButton,
        props: {
          appearance: 'ghost',
        }
      }
    ],

    // Implementar a possibilidade de customizar os botões extras no modal ao lado esquerdo dos botões padrões
    buttons: [
      {
        component: GlobalButton,
        props: {
          label: t('common.cancel'),
          icon: 'X',
          variant: 'secondary',
          onClick: () => {
            closeModal()
          }
        }
      },
      {
        component: GlobalButton,
        props: {
          label: t('common.save'),
          icon: 'Save',
          variant: 'primary',
          type: 'submit',
          onClick: () => {
            // A lógica de salvar será tratada pelo handleSave no AppGlobalModal.vue
            // que chama o submit do componente do formulário.
          }
        }
      }
    ]
  })
}
const props = defineProps({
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
  formComponent: { type: Object as PropType<Component>, required: false },
  formModalTitle: { type: String, default: '' },
  formModalSubtitle: { type: String, default: '' },
  formModalVariant: { type: String as PropType<'modal' | 'drawer'>, default: 'modal' },
  formModalPlacement: { type: String as PropType<'top' | 'right' | 'bottom' | 'left'>, default: 'right' },
  formModalIcon: { type: String, default: '' },
  formModalSize: { type: String as PropType<'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full'>, default: 'lg' },
  createButtonLabel: { type: String, default: '' },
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
