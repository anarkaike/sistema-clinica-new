<template>
  <div>
    <SessionHeader :title="t('components.buttons.title')" :subtitle="t('components.buttons.subtitle')" />
    <div class="max-h-[calc(100vh-350px)] overflow-y-auto space-y-3 pr-5">
      <Buttons />
    </div>
  </div>
</template>

<script setup>
import SessionHeader from '@components/layout/SessionHeader.vue'
import Buttons from '@/Pages/components/ButtonsTab/Buttons.vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
</script>
