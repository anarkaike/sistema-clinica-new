<template>
  <Card :title="t('components.form.dateAdvancedTitle')" :subtitle="t('components.form.dateAdvancedSubtitle')" headerIcon="CalendarClock">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.dateDisabledWeekends') }}</div>
        <FieldInput v-model:value="dv1" type="date" :disabledDate="disableWeekends" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.datetimeDisabledTime') }}</div>
        <a-date-picker v-model:value="dv2" showTime :disabledTime="disabledTime" style="width: 100%" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.rangeQuickPresets') }}</div>
        <a-range-picker v-model:value="dv3" :presets="presets" style="width: 100%" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.yearDisabledPast') }}</div>
        <FieldInput v-model:value="dv4" type="date-year" :disabledDate="disablePastYears" />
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
const dv1 = ref(null)
const dv2 = ref(null)
const dv3 = ref([])
const dv4 = ref(null)
function disableWeekends(current){
  const d = current?.toDate?.() || current
  if (!d) return false
  const day = d.getDay()
  return day === 0 || day === 6
}
function disabledTime(){
  return { disabledHours: () => [0,1,2,3,4,5,23], disabledMinutes: () => [], disabledSeconds: () => [] }
}
const now = new Date()
const presets = [
  { label: t('period.today'), value: [now, now] },
  { label: t('period.last7Days'), value: [new Date(Date.now() - 6*24*3600*1000), now] },
  { label: t('components.form.last30Days'), value: [new Date(Date.now() - 29*24*3600*1000), now] },
]
function disablePastYears(current){
  const d = current?.toDate?.() || current
  return d ? d.getFullYear() < now.getFullYear() : false
}
</script>
