<template>
  <Card :title="t('components.form.timeTitle')" :subtitle="t('components.form.timeSubtitle')" headerIcon="Clock">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.timeBasic') }}</div>
        <FieldInput v-model:value="t1" type="time" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.withSeconds') }}</div>
        <FieldInput v-model:value="t2" type="time" format="HH:mm:ss" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.twelveHours') }}</div>
        <FieldInput v-model:value="t3" type="time" use12Hours format="h:mm a" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.minuteStep') }}</div>
        <FieldInput v-model:value="t4" type="time" :minuteStep="15" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.disabled') }}</div>
        <FieldInput v-model:value="t5" type="time" :disabled="true" />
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
const t1 = ref(null)
const t2 = ref(null)
const t3 = ref(null)
const t4 = ref(null)
const t5 = ref(null)
</script>
