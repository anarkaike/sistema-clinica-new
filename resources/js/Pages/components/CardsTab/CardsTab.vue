<template>
  <div class="space-y-6">
    <SessionHeader :title="t('components.cardsTab.title')" :subtitle="t('components.cardsTab.subtitle')" />
    <div class="max-h-[calc(100vh-350px)] overflow-y-auto space-y-3 pr-5">
    <Cards />
    </div>
  </div>
</template>

<script setup>
import SessionHeader from '@components/layout/SessionHeader.vue'
import Cards from '@/Pages/components/CardsTab/Cards.vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
</script>
