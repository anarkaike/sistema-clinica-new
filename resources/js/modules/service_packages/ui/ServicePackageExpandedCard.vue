<template>
  <div class="space-y-3 p-3 bg-neutral-50 dark:bg-neutral-900 rounded-lg">
    <div v-if="servicePackage.description" class="text-sm text-neutral-700 dark:text-neutral-300">
      <strong>{{ t('servicePackages.fields.description') }}:</strong>
      <p class="mt-1">{{ servicePackage.description }}</p>
    </div>
    
    <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
      <div class="text-sm">
        <strong class="text-neutral-600 dark:text-neutral-400">{{ t('servicePackages.fields.totalPrice') }}:</strong>
        <p class="text-neutral-900 dark:text-neutral-100">R$ {{ (servicePackage.total_price?.toFixed?.(2) ?? servicePackage.total_price ?? '0.00') }}</p>
      </div>
      
      <div class="text-sm" v-if="servicePackage.discount_amount > 0">
        <strong class="text-neutral-600 dark:text-neutral-400">{{ t('servicePackages.fields.discount') }}:</strong>
        <p class="text-neutral-900 dark:text-neutral-100">R$ {{ (servicePackage.discount_amount?.toFixed?.(2) ?? servicePackage.discount_amount ?? '0.00') }}</p>
      </div>
      
      <div class="text-sm" v-if="servicePackage.items_count !== null && servicePackage.items_count !== undefined">
        <strong class="text-neutral-600 dark:text-neutral-400">{{ t('servicePackages.itemsLabel') }}:</strong>
        <p class="text-neutral-900 dark:text-neutral-100">{{ servicePackage.items_count }}</p>
      </div>
      
      <div class="text-sm">
        <strong class="text-neutral-600 dark:text-neutral-400">{{ t('servicePackages.fields.status') }}:</strong>
        <p class="text-neutral-900 dark:text-neutral-100">
          <span :class="servicePackage.is_active ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'">
            {{ servicePackage.is_active ? t('common.active') : t('common.inactive') }}
          </span>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import type { ServicePackage } from '../domain/model'

const { t } = useI18n()

defineProps<{
  servicePackage: ServicePackage
}>()
</script>

