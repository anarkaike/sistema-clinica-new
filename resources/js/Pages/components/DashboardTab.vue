<template>
  <div>
    <div>{{ t('components.dashboard.appearanceSoft') }}</div>
    <div>{{ t('components.dashboard.appearanceSolid') }}</div>
    <div>{{ t('components.dashboard.appearanceOutline') }}</div>
    <div>{{ t('components.dashboard.appearanceGhost') }}</div>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
</script>
