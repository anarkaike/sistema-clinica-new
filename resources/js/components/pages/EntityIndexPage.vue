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
      <CreateUpdateButton v-if="props.formComponent" data-cy="entity-index-create" :label="props.createButtonLabel" icon="Plus" @click="openFormModal()" />
    </template>
    <template #body-content>
      <!-- : : : : : : : : : : : : PRE BODY CONTENT : : : : : : : : : : : : -->
      <slot name="pre-body-content" :search="search" :searchLive="searchInput" :page="page" :per_page="pageSize" :filters="filters" />

      <Card class="col-span-12">
        <!-- : : : : : : : : : : : : BODY CONTENT : : : : : : : : : : : : -->
        <div class="mt-1" data-cy="entity-body-content">
          <slot :search="search" :searchLive="searchInput" :page="page" :per_page="pageSize" :filters="filters" />
        </div>
        <!-- : : : : : : : : : : : : PAGINAÇÃO : : : : : : : : : : : : -->
        <PaginationBar class="mt-3 px-2" data-cy="pagination-bar" v-model:page="page" v-model:pageSize="pageSize" :pages="pages">
          <template #extra>
            <div class="flex gap-2 items-center">
              <LoadingOutlined v-if="syncing" class="w-5 h-5" />
              <a-tooltip v-else :title="(syncLabel && syncLabel.length) ? syncLabel : t('common.sync')">
                <RefreshCcw data-cy="sync-button" @click="onSyncNow" class="w-5 h-5 cursor-pointer" />
              </a-tooltip>
              <span class="text-xs text-neutral-500">{{ (lastSyncText && lastSyncText.length) ? lastSyncText : t('common.lastSync') }}: {{ lastSyncLabel }}</span>
            </div>
          </template>
        </PaginationBar>
      </Card>
      <!-- : : : : : : : : : : : : POS BODY CONTENT : : : : : : : : : : : : -->
      <slot name="pos-body-content" :search="search" :searchLive="searchInput" :page="page" :per_page="pageSize" :filters="filters" />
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
import { useDebounceFn } from '@common/utils/debounce'
import { useI18n } from 'vue-i18n'
import { useLayoutDensity } from '@composables/layoutDensity'
import { LoadingOutlined } from '@ant-design/icons-vue'
import { RefreshCcw } from 'lucide-vue-next'
import { useModal } from '@composables/useModal'
import CreateUpdateButton from '@buttons/CreateUpdateButton.vue'
import GlobalButton from '@buttons/GlobalButton.vue'
import ModalHeaderActionsDropdown from '@buttons/ModalHeaderActionsDropdown.vue'
import FieldInput from '@/components/forms/FieldInput.vue'

const { density: mobileView, toggle } = useLayoutDensity('ui:dashboardLayoutDensity', 'normal')

const { t } = useI18n()
const { openModal, closeModal } = useModal()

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
  formModalEditTitle: { type: String, default: '' },
  formModalEditSubtitle: { type: String, default: '' },
  formModalVariant: { type: String as PropType<'modal' | 'drawer'>, default: 'modal' },
  formModalPlacement: { type: String as PropType<'top' | 'right' | 'bottom' | 'left'>, default: 'right' },
  formModalIcon: { type: String, default: '' },
  formModalSize: { type: String as PropType<'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full'>, default: 'lg' },
  createButtonLabel: { type: String, default: '' },
  editingEntity: { type: Object as PropType<any>, default: null },
  formData: { type: Object as PropType<any>, default: null },
  footerInfos: { type: Array as PropType<any[]>, default: () => [] },
  headerActions: { type: Array as PropType<any[]>, default: () => [] },
})

const emit = defineEmits(['update:search', 'update:page', 'update:pageSize', 'update:filters', 'update:editingEntity', 'update:formData', 'edit-entity'])

const openFormModal = (entity: any = null) => {
  if (!props.formComponent) return

  // Atualiza editingEntity via v-model
  emit('update:editingEntity', entity)

  // Determina título e subtítulo baseado no modo (criação ou edição)
  const isEditMode = !!entity
  const title = isEditMode
    ? (props.formModalEditTitle || props.formModalTitle)
    : props.formModalTitle
  const subtitle = isEditMode
    ? (props.formModalEditSubtitle || props.formModalSubtitle)
    : props.formModalSubtitle

  openModal({
    component: props.formComponent,
    entity: entity,
    title: title,
    subtitle: subtitle,
    variant: props.formModalVariant,
    placement: props.formModalPlacement,
    icon: props.formModalIcon,
    size: props.formModalSize,
    headerActions: props.headerActions.length > 0 ? props.headerActions : [
      {
        component: ModalHeaderActionsDropdown,
      }
    ],
    buttons: [
      {
        component: GlobalButton,
        props: {
          'data-cy': 'modal-cancel',
          label: t('common.cancel'),
          icon: 'X',
          variant: 'secondary',
          onClick: () => {
            closeModal()
            emit('update:editingEntity', null)
          }
        }
      },
      {
        component: CreateUpdateButton,
        props: {
          'data-cy': 'modal-save',
          label: t('common.save'),
          appearance: 'solid',
          type: 'submit',
          onClick: () => {
            console.log('[DEBUG] EntityIndexPage save button onClick bound to AppGlobalModal handleSave');
            // A lógica de salvar será tratada pelo handleSave no AppGlobalModal.vue
            // que chama o submit do componente do formulário.
          }
        }
      }
    ]
  })
}

const openEditModal = (entity: any) => {
  openFormModal(entity)
}

// Expõe método para uso externo via ref
defineExpose({
  openFormModal,
  openEditModal
})

const searchInput = ref(props.search)
const updateSearch = useDebounceFn((val: string) => { 
  emit('update:search', val)
  emit('update:page', 1) 
}, 500)

watch(() => props.search, (val) => {
  if (val !== searchInput.value) {
    searchInput.value = val
  }
})

watch(searchInput, (val) => { updateSearch(val) })
watch(() => props.page, () => { updateSearch.cancel() })
watch(() => props.filters, () => { updateSearch.cancel() }, { deep: true })

const page = ref(props.page)
const pageSize = ref(props.pageSize)
const filters = ref(props.filters)
const editingEntity = ref(props.editingEntity)
const formData = ref(props.formData)

watch(page, (val) => emit('update:page', val))
watch(pageSize, (val) => emit('update:pageSize', val))
watch(filters, (val) => emit('update:filters', val), { deep: true })
watch(() => props.editingEntity, (val) => { editingEntity.value = val })
watch(editingEntity, (val) => emit('update:editingEntity', val))
watch(() => props.formData, (val) => { formData.value = val })
watch(formData, (val) => emit('update:formData', val), { deep: true })
watch(() => props.filters, (val) => { filters.value = val }, { deep: true, immediate: true })
</script>
