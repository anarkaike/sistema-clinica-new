<template>
  <Card :title="`Card ${variant} ${appearance}`" :subtitle="t('components.cards.monthSales')" :appearance="appearance" :variant="variant" actions headerIcon="CircleDollarSign">
    <div>Conteúdo do card</div>
    <div>Conteúdo do card</div>
    <div>Conteúdo do card</div>
  </Card>
</template>

<script setup>
import Card from '@components/ui/Card.vue'
const props = defineProps({ appearance: { type: String, required: true }, variant: { type: String, required: true } })
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
</script>
