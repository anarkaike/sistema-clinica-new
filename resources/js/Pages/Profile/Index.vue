<template>
  <AppShell>
    <div class="space-y-4">
      <h1 class="text-2xl font-semibold">{{ t('profile.title') }}</h1>
      <Card :title="t('profile.userData')">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="text-xs text-neutral-500">{{ t('profile.name') }}</label>
            <input class="mt-1 w-full h-9 rounded-md border border-neutral-300 px-3 text-sm" />
          </div>
          <div>
            <label class="text-xs text-neutral-500">{{ t('profile.email') }}</label>
            <input class="mt-1 w-full h-9 rounded-md border border-neutral-300 px-3 text-sm" />
          </div>
        </div>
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
