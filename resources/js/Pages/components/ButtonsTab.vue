<template>
  <div>
    <SessionHeader title="Botões" subtitle="Variações e tipos de botões reutilizaveis do sistema" />
    <div class="max-h-[calc(100vh-350px)] overflow-y-auto space-y-3 pr-5">
      
            
      <Card 
        title="Botões com funcionalidades especiais" 
        subtitle="Botões que permitem seleções de data, período de datas, horário, intervalido de horário, seletor de opções única e múltiplas"
        collapsible
      >
        <div class="flex flex-wrap items-center gap-3">
          <DatePickerButton v-model="date" />
          <PeriodPickerButton v-model="period2" />
          <TimePickerButton v-model:value="time" />
          <TimeRangePickerButton v-model:start="timeStart" v-model:end="timeEnd" @apply="applyTimeRange" />
          <SelectorButton label="Seleção Única" :types="types" :value="selectedType" @select="val => selectedType = val" />
          <SelectorButton label="Seleção Múltipla" :types="categories" :value="selectedCategories" multiple @select="val => selectedCategories = val" />
        </div>
      </Card>

      <DefaultButtonCard />

      <ButtonColorPaletteCard appearance="solid" />
      <ButtonColorPaletteCard appearance="outline" />
      <ButtonColorPaletteCard appearance="soft" />
      <ButtonColorPaletteCard appearance="ghost" />

    </div>

  </div>
</template>

<script setup>
import Card from '@components/ui/Card.vue'
import DatePickerButton from '@components/ui/buttons/DatePickerButton.vue'
import PeriodPickerButton from '@components/ui/buttons/PeriodPickerButton.vue'
import TimePickerButton from '@components/ui/buttons/TimePickerButton.vue'
import TimeRangePickerButton from '@components/ui/buttons/TimeRangePickerButton.vue'
import SelectorButton from '@components/ui/buttons/SelectorButton.vue'
import SessionHeader from '@components/layout/SessionHeader.vue'
import ButtonColorPaletteCard from './ButtonColorPaletteCard.vue'
import DefaultButtonCard from './DefaultButtonCard.vue'



import { ref } from 'vue'

const period2 = ref({ start: null, end: null, key: 'custom' })
const time = ref('')
const date = ref('')
const timeStart = ref('')
const timeEnd = ref('')
const selectedType = ref(null)
const types = [ { label: 'Consulta', value: 'consulta' }, { label: 'Procedimento', value: 'procedimento' } ]
const categories = [
  { label: 'Promoções', value: 'promo' },
  { label: 'Novidades', value: 'news' },
  { label: 'Estéticos', value: 'esthetic' },
  { label: 'Cirúrgicos', value: 'surgery' },
  { label: 'Dermatológicos', value: 'derm' },
]
const selectedCategories = ref([])
const openState = ref('closed')
function onDelete(){}
function applyTimeRange(){}
</script>
