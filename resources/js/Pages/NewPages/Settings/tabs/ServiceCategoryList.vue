<template>
  <div class="space-y-6">
    <Card :title="t('settings.tabs.proceduresCategory')" class="!w-full">
      <div class="flex items-center justify-between mb-3">
        <div class="text-sm text-neutral-600">
          <span v-if="isLoading">{{ t('common.loading') }}</span>
          <span v-else>{{ t('common.total_records', { count: meta.total }) }}</span>
        </div>

        <GlobalButton
          color="blue"
          appearance="solid"
          icon="Plus"
          :label="t('settings.proceduresCategory.create_button')"
          data-cy="settings-service-category-create"
          @click="openCreate"
        />
      </div>

      <ListCard
        :items="items"
        key-field="id"
        v-model:expandedMap="expanded"
        :emptyState="emptyStateConfig"
        @edit-click="openEdit"
        @delete-click="handleDelete"
      >
        <template #item="{ item: c }">
          <ListEntityItem :initials="initials(c)" :title="c.name" :subtitle="formatSubtitle(c)" />
        </template>
        <template #empty-actions>
          <GlobalButton
            color="blue"
            appearance="solid"
            icon="Plus"
            :label="t('settings.proceduresCategory.create_button')"
            @click="openCreate"
          />
        </template>
      </ListCard>
    </Card>

    <AppModal
      v-model:open="modalOpen"
      :title="editingId ? t('settings.proceduresCategory.edit_title') : t('settings.proceduresCategory.create_title')"
      :subtitle="editingId ? t('settings.proceduresCategory.edit_subtitle') : t('settings.proceduresCategory.create_subtitle')"
      @ok="handleSave"
    >
      <ServiceCategoryForm :form="form" :errors="errors" />

      <template #footer>
        <div class="flex justify-end gap-2 w-full">
          <SecondaryButton :label="t('common.cancel')" :disabled="saving" @click="modalOpen = false" />
          <PrimaryButton :label="t('common.save')" :loading="saving" @click="handleSave" />
        </div>
      </template>
    </AppModal>
  </div>
</template>

<script setup>
import { computed, ref, reactive, watch } from 'vue'
import Card from '@components/ui/Card.vue'
import AppModal from '@components/ui/AppModal.vue'
import { useI18n } from 'vue-i18n'
import ServiceCategoryForm from './ServiceCategoryForm.vue'

import ListCard from '@components/lists/ListCard.vue'
import ListEntityItem from '@components/lists/ListEntityItem.vue'
import GlobalButton from '@components/ui/buttons/GlobalButton.vue'
import PrimaryButton from '@components/ui/buttons/PrimaryButton.vue'
import SecondaryButton from '@components/ui/buttons/SecondaryButton.vue'

import { autoModules } from '@/modules/auto/entities'
import { useAuthStore } from '@/stores/auth'
import { pinia } from '@/stores'
import { storeToRefs } from 'pinia'
import { useFilteredPagedList } from '@/common/lists/useFilteredPagedList'

const { t } = useI18n()

const props = defineProps({ businessUnit: { type: Object, default: () => null } })

const auth = useAuthStore(pinia)
const businessId = computed(() => Number(auth.business?.business_id || auth.user?.business_id || 0))
const businessUnitId = computed(() => Number(props.businessUnit?.id ?? props.businessUnit?.business_unit_id ?? 0))

const listParams = computed(() => ({
  page: 1,
  per_page: 50,
  filters: businessUnitId.value ? { business_unit_id: businessUnitId.value } : {}
}))

// Queries
const listQuery = autoModules.service_categories.queries.useList(businessId.value, listParams)
const isLoading = computed(() => !!listQuery.isLoading?.value)

const store = autoModules.service_categories.useCatalog(pinia)
const { records } = storeToRefs(store)

const expanded = ref({})

function categoryMatches(c, term) {
  const t = String(term || '').trim().toLowerCase()
  const name = String(c?.name || '').trim().toLowerCase()
  return name.includes(t)
}

function scopeByBusinessUnit(arr, bid) {
  const buId = businessUnitId.value
  return (arr || []).filter((c) => {
    if (bid && (c?.business_id != null) && Number(c.business_id) !== Number(bid)) return false
    if (buId && (c?.business_unit_id != null) && Number(c.business_unit_id) !== Number(buId)) return false
    return true
  })
}

const search = ref('')
const page = ref(1)
const perPage = ref(50)
const { items, meta } = useFilteredPagedList(records, {
  businessIdRef: businessId,
  searchRef: search,
  pageRef: page,
  perPageRef: perPage,
  matchFn: categoryMatches,
  scopeFn: scopeByBusinessUnit,
})

const emptyStateConfig = computed(() => ({
  title: t('common.no_records'),
  description: t('common.click_create_to_start'),
  icon: 'List',
}))

function initials(c) {
  const name = String(c?.name || '').trim()
  return name ? name.slice(0, 2).toUpperCase() : '--'
}

function formatSubtitle(c) {
  const id = c?.id != null ? `#${c.id}` : null
  const status = c?.is_active ? t('common.active') : t('common.inactive')
  return [id, status].filter(Boolean).join(' • ')
}

// Mutations
const createMutation = autoModules.service_categories.queries.useCreate()
const updateMutation = autoModules.service_categories.queries.useUpdate()
const removeMutation = autoModules.service_categories.queries.useRemove()

// Modal & Form State
const modalOpen = ref(false)
const editingId = ref(null)
const saving = ref(false)
const form = reactive({
  name: '',
  is_active: true
})
const errors = reactive({ name: '' })

function resetForm() {
  form.name = ''
  form.is_active = true
  editingId.value = null
  errors.name = ''
}

function openCreate() {
  resetForm()
  modalOpen.value = true
}

function openEdit(category) {
  form.name = category?.name || ''
  form.is_active = !!category?.is_active
  editingId.value = category?.id ?? null
  errors.name = ''
  modalOpen.value = true
}

watch(modalOpen, (open) => {
  if (!open) resetForm()
})

watch(
  () => form.name,
  (val) => {
    if (errors.name && String(val || '').trim()) {
      errors.name = ''
    }
  }
)

async function handleSave() {
  if (saving.value) return
  const name = String(form.name || '').trim()
  if (!name) {
    errors.name = t('validation.required')
    return
  }

  try {
    saving.value = true
    if (editingId.value) {
      await updateMutation.mutateAsync({
        id: Number(editingId.value),
        payload: { name, is_active: !!form.is_active }
      })
    } else {
      const payload = {
        name,
        is_active: !!form.is_active,
        business_id: businessId.value,
        ...(businessUnitId.value ? { business_unit_id: businessUnitId.value } : {})
      }
      await createMutation.mutateAsync(payload)
    }

    modalOpen.value = false
    await listQuery.refetch()
  } catch (error) {
    // As notificações padrão já são tratadas no onError do mutation
    console.error(error)
  } finally {
    saving.value = false
  }
}

async function handleDelete(category) {
  try {
    const id = Number(category?.id ?? category)
    if (!id) return
    await removeMutation.mutateAsync(id)
    await listQuery.refetch()
  } catch (error) {
    console.error(error)
  }
}
</script>


