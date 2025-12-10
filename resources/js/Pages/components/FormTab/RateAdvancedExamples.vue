<template>
  <Card :title="t('components.form.rateAdvancedTitle')" :subtitle="t('components.form.rateAdvancedSubtitle')" headerIcon="Star">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.tooltipsCustom') }}</div>
        <FieldScale v-model:value="r1" type="rate" :tooltips="tooltips" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.count10') }}</div>
        <FieldScale v-model:value="r2" type="rate" :count="10" />
      </div>
    </div>
  </Card>
</template>

<script setup>
import { ref } from 'vue'
import Card from '@components/ui/Card.vue'
import FieldScale from '@components/forms/FieldScale.vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const r1 = ref(3)
const r2 = ref(8)
const tooltips = [t('components.form.rateWorst'), t('components.form.rateBad'), t('components.form.rateOk'), t('components.form.rateGood'), t('components.form.rateExcellent')]
</script>
