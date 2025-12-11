<template>
  <Card :title="t('components.form.selectMaxTag.title')" :subtitle="t('components.form.selectMaxTag.subtitle')" headerIcon="Tag">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.selectMaxTag.count2') }}</div>
        <a-select v-model:value="m1" :options="opts" mode="multiple" :maxTagCount="2" style="width: 100%" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.selectMaxTag.textLength4') }}</div>
        <a-select v-model:value="m2" :options="opts" mode="multiple" :maxTagTextLength="4" style="width: 100%" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.selectMaxTag.placeholder') }}</div>
        <a-select v-model:value="m3" :options="opts" mode="multiple" :maxTagCount="1" :maxTagPlaceholder="() => t('components.form.selectMaxTag.more')" style="width: 100%" />
      </div>
    </div>
  </Card>
</template>

<script setup>
import { ref, computed } from 'vue'
import Card from '@components/ui/Card.vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const opts = computed(() => [
  { label: t('common.alpha'), value: 'alpha' },
  { label: t('common.beta'), value: 'beta' },
  { label: t('common.gamma'), value: 'gamma' },
  { label: t('common.delta'), value: 'delta' }
])

const m1 = ref(['alpha','beta'])
const m2 = ref(['alpha','gamma'])
const m3 = ref(['alpha','beta','gamma'])
</script>
