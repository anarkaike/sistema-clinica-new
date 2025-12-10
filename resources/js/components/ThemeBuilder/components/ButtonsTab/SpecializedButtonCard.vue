<template>
  <Card 
    :title="t('theme.buttons.specialTitle')" 
    :subtitle="t('theme.buttons.specialSubtitle')"
    collapsible
  >
    <div class="flex flex-wrap items-center gap-3">
      <DatePickerButton v-model="date" />
      <PeriodPickerButton v-model="period2" />
      <TimePickerButton v-model:value="time" />
      <TimeRangePickerButton v-model:start="timeStart" v-model:end="timeEnd" @apply="applyTimeRange" />
      <SelectorButton :label="t('theme.buttons.singleSelect')" :types="types" :value="selectedType" @select="val => selectedType = val" />
      <SelectorButton :label="t('theme.buttons.multiSelect')" :types="categories" :value="selectedCategories" multiple @select="val => selectedCategories = val" />
    </div>
  </Card>
</template>

<script setup>
import Card from '@components/ui/Card.vue'
import DatePickerButton from '@components/ui/buttons/DatePickerButton.vue'
import PeriodPickerButton from '@components/ui/buttons/PeriodPickerButton.vue'
import TimePickerButton from '@components/ui/buttons/TimePickerButton.vue'
import TimeRangePickerButton from '@components/ui/buttons/TimeRangePickerButton.vue'
import SelectorButton from '@components/ui/buttons/SelectorButton.vue'
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()

const period2 = ref({ start: null, end: null, key: 'custom' })
const time = ref('')
const date = ref('')
const timeStart = ref('')
const timeEnd = ref('')
const selectedType = ref(null)
const types = [ { label: t('theme.types.consultation'), value: 'consulta' }, { label: t('theme.types.procedure'), value: 'procedimento' } ]
const categories = [
  { label: t('theme.categories.promotions'), value: 'promo' },
  { label: t('theme.categories.news'), value: 'news' },
  { label: t('theme.categories.aesthetic'), value: 'esthetic' },
  { label: t('theme.categories.surgery'), value: 'surgery' },
  { label: t('theme.categories.derm'), value: 'derm' },
]
const selectedCategories = ref([])
function applyTimeRange(){}
</script>
