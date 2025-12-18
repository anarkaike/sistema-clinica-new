<template>
  <Card 
    :title="t('components.buttons.specialized.title')" 
    :subtitle="t('components.buttons.specialized.subtitle')"
    collapsible
  >
    <div class="flex flex-wrap items-center gap-3">
      <DatePickerButton v-model="date" />
      <PeriodPickerButton v-model="period2" />
      <TimePickerButton v-model:value="time" />
      <TimeRangePickerButton v-model:start="timeStart" v-model:end="timeEnd" @apply="applyTimeRange" />
      <SelectorButton :label="t('components.buttons.specialized.singleSelection')" :types="types" :value="selectedType" @select="val => selectedType = val" />
      <SelectorButton :label="t('components.buttons.specialized.multipleSelection')" :types="categories" :value="selectedCategories" multiple @select="val => selectedCategories = val" />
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
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()

const period2 = ref({ start: null, end: null, key: 'custom' })
const time = ref('')
const date = ref('')
const timeStart = ref('')
const timeEnd = ref('')
const selectedType = ref(null)
const types = computed(() => [ 
  { label: t('components.buttons.specialized.types.consultation'), value: 'consulta' }, 
  { label: t('components.buttons.specialized.types.procedure'), value: 'procedimento' } 
])
const categories = computed(() => [
  { label: t('components.buttons.specialized.categories.promotions'), value: 'promo' },
  { label: t('components.buttons.specialized.categories.news'), value: 'news' },
  { label: t('components.buttons.specialized.categories.aesthetic'), value: 'esthetic' },
  { label: t('components.buttons.specialized.categories.surgical'), value: 'surgery' },
  { label: t('components.buttons.specialized.categories.dermatological'), value: 'derm' },
])
const selectedCategories = ref([])
function applyTimeRange(){}
</script>
