<template>
  <Card :title="t('components.cards.paletteTitle', { appearance })" :subtitle="t('components.cards.paletteSubtitle')">
    <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
      <CardColor v-for="color in colors" :key="color" :appearance="appearance" :variant="color" />
    </div>
  </Card>
</template>

<script setup>
import Card from '@components/ui/Card.vue'
import CardColor from './CardColor.vue'
const props = defineProps({ appearance: { type: String, required: true } })
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const colors = [
  'blue',
  'green',
  'amber',
  'orange',
  'red',
  'black',
  'gray',
  'violet',
  'pink',
  'neutral',
  'yellow',
  'lime',
  'emerald',
  'teal',
  'cyan',
  'sky',
  'indigo',
  'fuchsia',
  'rose',
  'slate',
  'zinc',
  'stone',
]
</script>
