<template>
  <Card :title="t('components.form.datesTitle')" :subtitle="t('components.form.datesSubtitle')" headerIcon="Calendar">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.dateDay') }}</div>
        <FieldInput v-model:value="d1" type="date" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.datetime') }}</div>
        <FieldInput v-model:value="d2" type="datetime" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.range') }}</div>
        <FieldInput v-model:value="d3" type="daterange" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.week') }}</div>
        <FieldInput v-model:value="d4" type="date-week" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.month') }}</div>
        <FieldInput v-model:value="d5" type="date-month" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.quarter') }}</div>
        <FieldInput v-model:value="d6" type="date-quarter" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.year') }}</div>
        <FieldInput v-model:value="d7" type="date-year" />
      </div>
    </div>
  </Card>
</template>

<script setup>
import { ref } from 'vue'
import Card from '@components/ui/Card.vue'
import FieldInput from '@components/forms/FieldInput.vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const d1 = ref(null)
const d2 = ref(null)
const d3 = ref([])
const d4 = ref(null)
const d5 = ref(null)
const d6 = ref(null)
const d7 = ref(null)
</script>
