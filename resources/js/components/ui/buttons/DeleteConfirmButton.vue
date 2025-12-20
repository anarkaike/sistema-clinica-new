<template>
  <GlobalButton v-bind="$attrs" :label="t('common.delete')" icon="Trash2" color="red" appearance="solid" confirm :confirmText="confirmText" :loading="loading" :onlyicon="onlyicon" @confirm="$emit('confirm')" />
</template>

<script setup>
import GlobalButton from './GlobalButton.vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
defineProps({ confirmText: { type: String, default: () => t('common.confirmDeletePermanent') }, loading: { type: Boolean, default: false }, onlyicon: { type: Boolean, default: false } })
defineEmits(['confirm'])
</script>
