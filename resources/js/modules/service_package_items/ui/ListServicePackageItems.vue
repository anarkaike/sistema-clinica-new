<template>
  <div>
    <div v-if="items.length === 0" class="text-sm text-neutral-500 dark:text-neutral-400 py-4 text-center">
      {{ t('servicePackages.items.empty') }}
    </div>
    <div v-else class="space-y-2" data-cy="service-package-items-list">
      <div
        v-for="(item, index) in items"
        :key="item.id"
        class="flex items-center gap-3 p-3 border border-neutral-200 dark:border-neutral-700 rounded-lg"
        :data-cy="`service-package-item-${index}`"
      >
        <div class="flex-1 grid grid-cols-4 gap-3">
          <div>
            <div class="text-xs text-neutral-500 dark:text-neutral-400">{{ t('servicePackages.items.fields.service') }}</div>
            <div class="text-sm font-medium">{{ getServiceName(item.service_id) }}</div>
          </div>
          <div>
            <div class="text-xs text-neutral-500 dark:text-neutral-400">{{ t('servicePackages.items.fields.price') }}</div>
            <div class="text-sm">R$ {{ (item.unit_price?.toFixed?.(2) ?? item.unit_price ?? '0.00') }}</div>
          </div>
          <div>
            <div class="text-xs text-neutral-500 dark:text-neutral-400">{{ t('servicePackages.items.fields.sessions') }}</div>
            <div class="text-sm">{{ item.sessions_included ?? item.quantity ?? '-' }}</div>
          </div>
          <div>
            <div class="text-xs text-neutral-500 dark:text-neutral-400">{{ t('servicePackages.items.fields.subtotal') }}</div>
            <div class="text-sm font-semibold">R$ {{ (item.total_price?.toFixed?.(2) ?? item.total_price ?? '0.00') }}</div>
          </div>
        </div>
        <DeleteConfirmButton
          :data-cy="`service-package-item-delete-${index}`"
          :tooltip="t('common.delete')"
          appearance="ghost"
          onlyicon
          @confirm="handleRemove(item.id)"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { logger } from '@/utils/logger'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import DeleteConfirmButton from '@components/ui/buttons/DeleteConfirmButton.vue'
import { useRemoveServicePackageItem } from '../data/queries'
import { useServicesCatalog } from '@modules/services/catalog/services.store'
import { storeToRefs } from 'pinia'
import { pinia } from '@/stores'
import type { ServicePackageItem } from '../domain/model'

const { t } = useI18n()

const props = defineProps<{
  items: ServicePackageItem[]
  businessId: number
}>()

const emit = defineEmits(['item-removed'])

const removeMutation = useRemoveServicePackageItem()

const servicesStore = useServicesCatalog(pinia)
const { records: servicesRecords } = storeToRefs(servicesStore)

const getServiceName = (serviceId: number): string => {
  const service = servicesRecords.value.get(serviceId)
  return service?.name || t('servicePackages.items.unknownService')
}

const handleRemove = async (id: number) => {
  try {
    await removeMutation.mutateAsync(id)
    emit('item-removed', id)
  } catch (error) {
    logger.error('Erro ao remover item do pacote:', error)
  }
}
</script>

