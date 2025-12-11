<template>
  <Card :title="t('components.form.selectResponsive.title')" :subtitle="t('components.form.selectResponsive.subtitle')" headerIcon="StretchHorizontal">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.selectResponsive.container') }}</div>
        <div class="w-full md:w-1/2">
          <a-select v-model:value="v1" :options="opts" :dropdownMatchSelectWidth="false" style="width: 100%" />
        </div>
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.selectResponsive.fullWidth') }}</div>
        <div class="w-full">
          <a-select v-model:value="v2" :options="opts" style="width: 100%" />
        </div>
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

const v1 = ref(null)
const v2 = ref(null)
</script>
