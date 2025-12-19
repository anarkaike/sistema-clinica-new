<template>
  <div class="space-y-6">
    <Card :title="t('settings.tabs.proceduresCategory')" class="!w-full">
      <div class="flex items-center justify-between mb-3">
        <div class="text-sm text-neutral-600">
          <span v-if="isLoading">{{ t('common.loading') }}</span>
          <span v-else>{{ t('common.total_records', { count: categories.length }) }}</span>
        </div>
        <a-button type="primary" @click="openCreate">
          <template #icon><Icon name="Plus" class="w-4 h-4 mr-1" /></template>
          {{ t('common.create') }}
        </a-button>
      </div>
      
      <div v-if="isLoading" class="py-8 text-center text-neutral-500">
        <Icon name="Loader" class="w-8 h-8 mx-auto animate-spin mb-2" />
        {{ t('common.loading_data') }}
      </div>

      <div v-else-if="categories.length === 0" class="py-8 text-center text-neutral-500 bg-neutral-50 rounded-lg border border-neutral-100">
        <Icon name="List" class="w-10 h-10 mx-auto text-neutral-300 mb-2" />
        <div class="text-sm font-medium">{{ t('common.no_records') }}</div>
        <div class="text-xs mt-1">{{ t('common.click_create_to_start') }}</div>
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-3">
        <Card v-for="c in categories" :key="c.id" :title="c.name" :subtitle="c.description">
          <div class="flex items-center justify-between mt-2 pt-2 border-t border-neutral-100">
            <div class="flex items-center gap-2">
               <span :class="['w-2 h-2 rounded-full', c.is_active ? 'bg-green-500' : 'bg-red-500']"></span>
               <span class="text-xs text-neutral-500">{{ c.is_active ? t('common.active') : t('common.inactive') }}</span>
            </div>
            <div class="flex items-center gap-2">
              <a-button size="small" @click="openEdit(c)">
                <template #icon><Icon name="Edit" class="w-3 h-3" /></template>
              </a-button>
              <a-popconfirm :title="t('common.confirm_delete')" @confirm="handleDelete(c.id)">
                <a-button size="small" danger>
                  <template #icon><Icon name="Trash" class="w-3 h-3" /></template>
                </a-button>
              </a-popconfirm>
            </div>
          </div>
        </Card>
      </div>
    </Card>

    <AppModal
      v-model:open="modalOpen"
      :title="editingId ? t('settings.proceduresCategory.edit_title') : t('settings.proceduresCategory.create_title')"
      :ok-text="t('common.save')"
      :cancel-text="t('common.cancel')"
      @ok="handleSave"
    >
      <a-form layout="vertical" class="space-y-4">
        <FormField
          id="cat_name"
          v-model:value="form.name"
          :label="t('common.name')"
          name="name"
          :rules="[{ required: true, message: t('validation.required') }]"
        />
        
        <FormField
          id="cat_desc"
          v-model:value="form.description"
          :label="t('common.description')"
          type="textarea"
          name="description"
        />

        <div class="flex items-center gap-2">
          <a-switch v-model:checked="form.is_active" id="cat_active" />
          <label for="cat_active" class="text-sm cursor-pointer select-none" @click="form.is_active = !form.is_active">
            {{ form.is_active ? t('common.active') : t('common.inactive') }}
          </label>
        </div>
      </a-form>
    </AppModal>
  </div>
</template>

<script setup>
import { computed, ref, reactive } from 'vue'
import Card from '@components/ui/Card.vue'
import AppModal from '@components/ui/AppModal.vue'
import FormField from '@components/forms/FormField.vue'
import Icon from '@components/ui/Icon.vue'
import { useI18n } from 'vue-i18n'
import { message } from 'ant-design-vue'

const { t } = useI18n()
defineProps({ businessUnit: { type: Object, default: () => null } })

import { autoModules } from '@/modules/auto/entities'
import { useAuthStore } from '@/stores/auth'
import { pinia } from '@/stores'

const auth = useAuthStore(pinia)
const businessId = computed(() => Number(auth.business?.business_id || 0))

// Queries
const params = { page: 1, per_page: 50 }
const listQuery = autoModules.service_categories.queries.useList(businessId.value, params)
const categories = computed(() => listQuery?.data?.value?.rows || [])
const isLoading = computed(() => listQuery.isLoading.value)

// Mutations
const createMutation = autoModules.service_categories.mutations.useCreate()
const updateMutation = autoModules.service_categories.mutations.useUpdate()
const deleteMutation = autoModules.service_categories.mutations.useDelete()

// Modal & Form State
const modalOpen = ref(false)
const editingId = ref(null)
const form = reactive({
  name: '',
  description: '',
  is_active: true
})

function resetForm() {
  form.name = ''
  form.description = ''
  form.is_active = true
  editingId.value = null
}

function openCreate() {
  resetForm()
  modalOpen.value = true
}

function openEdit(category) {
  form.name = category.name
  form.description = category.description
  form.is_active = category.is_active
  editingId.value = category.id
  modalOpen.value = true
}

async function handleSave() {
  if (!form.name) {
    message.error(t('validation.required_fields'))
    return
  }

  try {
    if (editingId.value) {
      await updateMutation.mutateAsync({
        id: editingId.value,
        data: { ...form }
      })
      message.success(t('common.updated_successfully'))
    } else {
      await createMutation.mutateAsync({
        ...form,
        business_id: businessId.value // Ensure business_id is passed if needed, though often handled by backend scope
      })
      message.success(t('common.created_successfully'))
    }
    modalOpen.value = false
    listQuery.refetch()
  } catch (error) {
    console.error(error)
    message.error(t('common.error_occurred'))
  }
}

async function handleDelete(id) {
  try {
    await deleteMutation.mutateAsync(id)
    message.success(t('common.deleted_successfully'))
    listQuery.refetch()
  } catch (error) {
    console.error(error)
    message.error(t('common.error_occurred'))
  }
}
</script>
