<template>
  <Card :title="t('components.form.selectVirtual.title')" :subtitle="t('components.form.selectVirtual.subtitle')" headerIcon="Columns">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.selectVirtual.noMatchWidth') }}</div>
        <a-select v-model:value="v1" :options="opts" :dropdownMatchSelectWidth="false" style="width: 240px" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.selectVirtual.noVirtual') }}</div>
        <a-select v-model:value="v2" :options="largeOpts" :virtual="false" style="width: 240px" />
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
  { label: t('common.alpha'), value: 'a' },
  { label: t('common.beta'), value: 'b' },
  { label: t('common.gamma'), value: 'c' }
])

const largeOpts = computed(() => 
  Array.from({ length: 200 }).map((_, i) => ({ 
    label: t('components.form.selectVirtual.item') + ' ' + i, 
    value: 'i' + i 
  }))
)

const v1 = ref(null)
const v2 = ref(null)
</script>
