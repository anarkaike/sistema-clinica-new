<template>
  <GlobalButton v-bind="$attrs" :label="label" icon="FileText" color="slate" appearance="outline" :loading="loading" :onlyicon="onlyicon" @click="$emit('click')" />
</template>

<script setup>
import GlobalButton from './GlobalButton.vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
defineProps({ label: { type: String, default: () => t('report.label') }, loading: { type: Boolean, default: false }, onlyicon: { type: Boolean, default: false } })
defineEmits(['click'])
</script>
