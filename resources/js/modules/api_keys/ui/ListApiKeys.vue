<template>
  <div>
    <ListCard
      :items="items"
      key-field="id"
      v-model:expandedMap="expanded"
      :emptyState="emptyStateConfig"
      :deletingIds="props.deletingIds"
      @edit-click="(k) => $emit('edit-click', k)"
      @delete-click="(k) => $emit('delete-click', k)"
    >
      <template #item="{ item: k }">
        <ListEntityItem
          :initials="(k.name?.slice(0, 2)?.toUpperCase())"
          :title="k.name"
          :subtitle="formatSubtitle(k)"
        />
      </template>
      <template #item-expanded="{ item: k }">
        <div class="space-y-3 pt-2">
          <!-- Chave de API Completa - Primeiro item, sempre visível quando disponível -->
          <div v-if="k.secret && typeof k.secret === 'string' && k.secret.length > 0" class="mb-3">
            <div class="text-xs font-semibold text-neutral-500 dark:text-neutral-400 mb-1">{{ t('api_keys.fullApiKey') }}</div>
            <div class="flex items-center gap-2 p-3 bg-neutral-50 dark:bg-neutral-900 rounded-lg border border-neutral-200 dark:border-neutral-800">
              <code class="text-sm font-mono break-all flex-1 text-neutral-800 dark:text-neutral-200">{{ k.secret }}</code>
              <GlobalButton
                icon="Copy"
                onlyicon
                appearance="ghost"
                color="blue"
                :tooltip="t('api_keys.copySecret')"
                @click="copySecret(k.secret)"
              />
            </div>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <div class="text-xs font-semibold text-neutral-500 dark:text-neutral-400 mb-1">{{ t('api_keys.form.name') }}</div>
              <div class="text-sm text-neutral-800 dark:text-neutral-200">{{ k.name }}</div>
            </div>
            <div v-if="k.created_at">
              <div class="text-xs font-semibold text-neutral-500 dark:text-neutral-400 mb-1">Criado em</div>
              <div class="text-sm text-neutral-800 dark:text-neutral-200">{{ formatDate(k.created_at) }}</div>
            </div>
            <div v-if="k.expires_at">
              <div class="text-xs font-semibold text-neutral-500 dark:text-neutral-400 mb-1">{{ t('api_keys.form.expiresAt') }}</div>
              <div class="text-sm text-neutral-800 dark:text-neutral-200">{{ formatDate(k.expires_at) }}</div>
            </div>
            <div v-if="k.last_used_at">
              <div class="text-xs font-semibold text-neutral-500 dark:text-neutral-400 mb-1">Último uso</div>
              <div class="text-sm text-neutral-800 dark:text-neutral-200">{{ formatDate(k.last_used_at) }}</div>
            </div>
            <div v-if="k.revoked_at">
              <div class="text-xs font-semibold text-neutral-500 dark:text-neutral-400 mb-1">Revogada em</div>
              <div class="text-sm text-red-600 dark:text-red-400">{{ formatDate(k.revoked_at) }}</div>
            </div>
          </div>
          <div v-if="k.scopes && k.scopes.length > 0">
            <div class="text-xs font-semibold text-neutral-500 dark:text-neutral-400 mb-2">{{ t('api_keys.scopes') }}</div>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="scope in k.scopes"
                :key="scope"
                class="px-2 py-1 text-xs rounded-md bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200"
              >
                {{ scope }}
              </span>
            </div>
          </div>
        </div>
      </template>
      <template #empty-actions>
        <CreateUpdateButton
          :label="t('api_keys.emptyState.actionButton')"
          icon="Plus"
          @click="handleCreate"
        />
      </template>
    </ListCard>
  </div>
</template>

<script setup lang="ts">
import { logger } from '@/utils/logger'
import ListCard from '@components/lists/ListCard.vue'
import ListEntityItem from '@components/lists/ListEntityItem.vue'
import CreateUpdateButton from '@components/ui/buttons/CreateUpdateButton.vue'
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useListApiKeys } from '../data/queries'
import { useApiKeysCatalog } from '../catalog/apiKeys.store'
import { storeToRefs } from 'pinia'
import { pinia } from '@/stores'
import { useFilteredPagedList } from '@common/lists/useFilteredPagedList'
import { apiKeyMatches, scopeByBusiness } from '../utils/filter'
import type { ApiKey } from '../domain/model'
import GlobalButton from '@components/ui/buttons/GlobalButton.vue'
import { successT } from '@components/ui/notify-i18n'

const { t } = useI18n()

const props = defineProps<{
  businessId: number
  search: string
  searchLive: string
  page: number
  per_page: number
  filters: Record<string, any>
  deletingIds?: Set<number>
  onCreate?: () => void
}>()

const emit = defineEmits<{
  (e: 'edit-click', apiKey: ApiKey): void
  (e: 'delete-click', apiKey: ApiKey): void
}>()

const emptyStateConfig = computed(() => ({
  title: t('api_keys.emptyState.title'),
  description: t('api_keys.emptyState.description'),
  icon: 'KeyRound'
}))

const handleCreate = () => {
  if (props.onCreate) {
    props.onCreate()
  }
}

const expanded = ref<Record<number, boolean>>({})
const formatSubtitle = (k: ApiKey) => {
  const parts: string[] = []
  if (k.last_four) {
    parts.push(`****${k.last_four}`)
  }
  if (k.scopes && k.scopes.length > 0) {
    parts.push(`${k.scopes.length} ${t('api_keys.scopes')}`)
  }
  if (k.revoked_at) {
    parts.push(t('api_keys.revoked'))
  }
  return parts.join(' • ')
}

const formatDate = (dateString: string | null | undefined) => {
  if (!dateString) return '-'
  try {
    const date = new Date(dateString)
    return new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date)
  } catch {
    return dateString
  }
}

const copySecret = async (secret: string) => {
  if (!secret) {
    return
  }
  
  try {
    await navigator.clipboard.writeText(secret)
    successT('api_keys.secretCopied', 'api_keys.secretCopiedDescription')
  } catch (error) {
    logger.error('Erro ao copiar chave:', error)
  }
}

const params = computed(() => ({
  search: props.search,
  page: props.page,
  per_page: props.per_page,
  filters: props.filters
}))
const query = useListApiKeys(props.businessId, params)
const store = useApiKeysCatalog(pinia)
const { records } = storeToRefs(store)
const { items } = useFilteredPagedList(records, {
  businessIdRef: computed(() => props.businessId),
  searchRef: computed(() => props.searchLive),
  pageRef: computed(() => props.page),
  perPageRef: computed(() => props.per_page),
  matchFn: apiKeyMatches,
  scopeFn: (arr, bid) => scopeByBusiness(arr, bid)
})
</script>

