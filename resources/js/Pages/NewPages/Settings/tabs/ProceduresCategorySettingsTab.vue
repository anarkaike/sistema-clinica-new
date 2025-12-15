<template>
  <div class="space-y-6">
    <Card :title="t('settings.tabs.proceduresCategory')" class="!w-full">
      <div class="flex items-center justify-between mb-3">
        <div class="text-sm text-neutral-600">{{ t('common.loading') }}</div>
        <a-button type="primary">{{ t('common.create') }}</a-button>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        <Card v-for="c in categories" :key="c.id" :title="c.name" :subtitle="c.description" />
      </div>
    </Card>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import Card from '@components/ui/Card.vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
defineProps({ businessUnit: { type: Object, default: () => null } })
import { autoModules } from '@/modules/auto/entities'
import { useAuthStore } from '@/stores/auth'
import { pinia } from '@/stores'
const auth = useAuthStore(pinia)
const businessId = computed(() => Number(auth.business?.business_id || 0))
const params = { page: 1, per_page: 50 }
const q = autoModules.service_categories.queries.useList(businessId.value, params)
const categories = computed(() => q?.data?.value?.rows || [])
</script>
