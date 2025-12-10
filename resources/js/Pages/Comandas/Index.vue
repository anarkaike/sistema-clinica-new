<template>
  <AppShell>
    <div class="space-y-4">
      <h1 class="text-2xl font-semibold">{{ t('orders.title') }}</h1>
      <Card :title="t('orders.listTitle')">
        <div class="text-sm text-neutral-600">{{ t('orders.listSubtitle') }}</div>
      </Card>
    </div>
  </AppShell>
</template>

<script setup>
import AppShell from '@components/layout/AppShell.vue'
import Card from '@components/ui/Card.vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
</script>
