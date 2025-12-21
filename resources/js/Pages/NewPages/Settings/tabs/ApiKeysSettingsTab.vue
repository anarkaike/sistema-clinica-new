<template>
  <div class="space-y-6">
    <Card :title="t('settings.tabs.apiKeys')" class="w-full!">
      <div class="flex items-center justify-between mb-3">
        <div class="text-sm text-neutral-600">{{ lastSyncLabel || t('common.loading') }}</div>
        <CreateUpdateButton :label="t('api_keys.newApiKey')" icon="Plus" @click="openCreateModal" />
      </div>
      <ListApiKeys
        class="card-lg"
        :businessId="businessId"
        :search="search"
        :searchLive="search"
        :page="page"
        :per_page="pageSize"
        :filters="filters"
        :onCreate="openCreateModal"
        @edit-click="handleEditApiKey"
        @delete-click="handleDeleteApiKey"
      />
      <PaginationBar class="mt-3 px-2" v-model:page="page" v-model:pageSize="pageSize" :pages="pages">
        <template #extra>
          <div class="flex gap-2 items-center">
            <LoadingOutlined v-if="syncing" class="w-5 h-5" />
            <RefreshCcw v-else @click="onSyncNow" class="w-5 h-5 cursor-pointer" v-tooltip="t('common.sync')" />
            <span class="text-xs text-neutral-500">{{ t('common.lastSync') }}: {{ lastSyncLabel || '-' }}</span>
          </div>
        </template>
      </PaginationBar>
    </Card>

    <AppModal
      v-model:open="modalOpen"
      :title="editingId ? t('api_keys.editApiKey') : t('api_keys.newApiKey')"
      :subtitle="editingId ? t('api_keys.editingApiKey') : t('api_keys.creatingNewApiKey')"
      size="lg"
    >
      <ApiKeyForm ref="formRef" />

      <template #footer>
        <div class="flex justify-end gap-2 w-full">
          <SecondaryButton :label="t('common.cancel')" icon="X" :disabled="saving" @click="modalOpen = false" />
          <PrimaryButton :label="t('common.save')" icon="Check" :loading="saving" @click="handleSave" />
        </div>
      </template>
    </AppModal>

    <AppModal
      v-model:open="secretModalOpen"
      :title="t('api_keys.secretCreated')"
      :subtitle="t('api_keys.secretCreatedDescription')"
      size="lg"
    >
      <div class="space-y-4">
        <div class="p-4 bg-neutral-50 dark:bg-neutral-900 rounded-lg border border-neutral-200 dark:border-neutral-800">
          <div class="flex items-center justify-between gap-2">
            <code class="text-sm font-mono break-all flex-1">{{ createdSecret }}</code>
            <GlobalButton
              :icon="'Copy'"
              :onlyicon="true"
              :tooltip="t('api_keys.copySecret')"
              @click="copySecret"
            />
          </div>
        </div>
        <div class="text-sm text-neutral-600 dark:text-neutral-400">
          {{ t('api_keys.secretWarning') }}
        </div>
      </div>

      <template #footer>
        <div class="flex justify-end gap-2 w-full">
          <PrimaryButton :label="t('common.close')" icon="Check" @click="secretModalOpen = false" />
        </div>
      </template>
    </AppModal>

    <!-- Modal de confirmação de exclusão -->
    <AppModal
      v-model:open="deleteModalOpen"
      :title="t('common.confirmDelete')"
      size="md"
    >
      <div class="space-y-4">
        <p class="text-neutral-700 dark:text-neutral-300">
          {{ t('common.confirmDeletePermanent') }}
        </p>
        <div v-if="deletingApiKey" class="p-3 bg-neutral-50 dark:bg-neutral-900 rounded-lg border border-neutral-200 dark:border-neutral-800">
          <p class="font-semibold text-neutral-800 dark:text-neutral-200">{{ deletingApiKey.name }}</p>
          <p class="text-sm text-neutral-600 dark:text-neutral-400">****{{ deletingApiKey.last_four }}</p>
        </div>
      </div>

      <template #footer>
        <div class="flex justify-end gap-2 w-full">
          <SecondaryButton :label="t('common.cancel')" icon="X" :disabled="deleting" @click="deleteModalOpen = false" />
          <GlobalButton :label="t('common.confirm')" icon="Trash2" color="red" appearance="solid" :loading="deleting" @click="confirmDelete" />
        </div>
      </template>
    </AppModal>
  </div>
</template>

<script setup lang="ts">
import Card from '@components/ui/Card.vue'
import AppModal from '@components/ui/AppModal.vue'
import CreateUpdateButton from '@components/ui/buttons/CreateUpdateButton.vue'
import PrimaryButton from '@components/ui/buttons/PrimaryButton.vue'
import SecondaryButton from '@components/ui/buttons/SecondaryButton.vue'
import GlobalButton from '@components/ui/buttons/GlobalButton.vue'
import PaginationBar from '@components/ui/PaginationBar.vue'
import ListApiKeys from '@/modules/api_keys/ui/ListApiKeys.vue'
import ApiKeyForm from '@/modules/api_keys/ui/ApiKeyForm.vue'
import { ref, computed, watch, nextTick } from 'vue'
import { useI18n } from 'vue-i18n'
import { useAuthStore } from '@/stores/auth'
import { pinia } from '@/stores'
import { useApiKeysCatalog } from '@/modules/api_keys/catalog/apiKeys.store'
import { storeToRefs } from 'pinia'
import { useFilteredPagedList } from '@/common/lists/useFilteredPagedList'
import { useEntityIndex } from '@/common/lists/useEntityIndex'
import { apiKeyMatches, scopeByBusiness } from '@/modules/api_keys/utils/filter'
import { apiKeysKeys, keyToString } from '@/modules/api_keys/data/keys'
import { resyncStaleApiKeys, useCreateApiKey, useUpdateApiKey, useRemoveApiKey } from '@/modules/api_keys/data/queries'
import { useEditingEntity } from '@/composables/useEditingEntity'
import { LoadingOutlined } from '@ant-design/icons-vue'
import { RefreshCcw } from 'lucide-vue-next'
import { useListApiKeys } from '@/modules/api_keys/data/queries'
import { successT } from '@components/ui/notify-i18n'
import type { ApiKey } from '@/modules/api_keys/domain/model'

const { t } = useI18n()
const { editingEntity, clearEditingEntity } = useEditingEntity()

defineProps<{ businessUnit: { type: Object; default: () => null } }>()

const search = ref('')
const page = ref(1)
const pageSize = ref(10)
const filters = ref<Record<string, any>>({})
const syncing = ref(false)
const modalOpen = ref(false)
const secretModalOpen = ref(false)
const deleteModalOpen = ref(false)
const deletingApiKey = ref<ApiKey | null>(null)
const createdSecret = ref<string>('')
const editingId = ref<number | null>(null)
const formRef = ref<InstanceType<typeof ApiKeyForm> | null>(null)

const auth = useAuthStore(pinia)
const businessId = computed(() => Number(auth?.business?.business_id || 0))

const store = useApiKeysCatalog(pinia)
const { records } = storeToRefs(store)
const { meta } = useFilteredPagedList(records, {
  businessIdRef: businessId,
  searchRef: search,
  pageRef: page,
  perPageRef: pageSize,
  matchFn: apiKeyMatches as any,
  scopeFn: scopeByBusiness as any
})

const { pages, lastSyncLabel, onSyncNow } = useEntityIndex(
  businessId,
  store,
  apiKeysKeys,
  resyncStaleApiKeys,
  {
    searchRef: search,
    pageRef: page,
    pageSizeRef: pageSize,
    filtersRef: filters
  }
)

const createMutation = useCreateApiKey()
const updateMutation = useUpdateApiKey()
const removeMutation = useRemoveApiKey()

const saving = computed(() => createMutation.isPending.value || updateMutation.isPending.value)
const deleting = computed(() => removeMutation.isPending.value)

const openCreateModal = () => {
  editingId.value = null
  clearEditingEntity()
  modalOpen.value = true
}

const handleEditApiKey = (apiKey: ApiKey) => {
  editingId.value = apiKey.id
  editingEntity.value = apiKey
  modalOpen.value = true
}

const handleSave = async () => {
  if (!formRef.value || saving.value) {
    return
  }

  try {
    const formData = formRef.value.getFormData()
    if (!formData) {
      console.error('Form data is empty')
      return
    }

    const name = String(formData.name || '').trim()
    if (!name) {
      console.error('Name is required')
      return
    }

    if (!businessId.value) {
      console.error('Business ID is required')
      return
    }

    if (editingId.value) {
      await updateMutation.mutateAsync({
        id: editingId.value,
        payload: {
          business_id: businessId.value,
          name,
          expires_at: formData.expires_at || null,
        }
      })
    } else {
      await createMutation.mutateAsync({
        business_id: businessId.value,
        name,
        expires_at: formData.expires_at || null,
      })
    }

    // Fechar modal e limpar estado após sucesso
    modalOpen.value = false
    clearEditingEntity()
    editingId.value = null
    
    // Atualizar lista
    await onSyncNow()
  } catch (error) {
    // As notificações de erro já são tratadas no onError do mutation
    console.error('Error saving API key:', error)
  }
}

const handleDeleteApiKey = (apiKey: ApiKey) => {
  deletingApiKey.value = apiKey
  deleteModalOpen.value = true
}

const confirmDelete = async () => {
  if (!deletingApiKey.value || deleting.value) {
    return
  }

  try {
    await removeMutation.mutateAsync(deletingApiKey.value.id)
    deleteModalOpen.value = false
    deletingApiKey.value = null
    await onSyncNow()
  } catch (error) {
    // As notificações de erro já são tratadas no onError do mutation
    console.error('Error deleting API key:', error)
  }
}

// Resetar formulário quando o modal fechar
watch(modalOpen, (isOpen) => {
  if (!isOpen) {
    nextTick(() => {
      clearEditingEntity()
      editingId.value = null
    })
  }
})

const copySecret = async () => {
  if (!createdSecret.value) {
    return
  }
  
  try {
    await navigator.clipboard.writeText(createdSecret.value)
    successT('api_keys.secretCopied', 'api_keys.secretCopiedDescription')
  } catch (error) {
    console.error('Erro ao copiar chave:', error)
  }
}
</script>
