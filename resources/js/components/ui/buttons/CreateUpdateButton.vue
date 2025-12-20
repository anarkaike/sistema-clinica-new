<template>
  <GlobalButton v-bind="$attrs" :label="label" icon="Save" color="green" appearance="solid" :loading="loading" @click="$emit('click')" />
</template>

<script setup>
import GlobalButton from './GlobalButton.vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
defineProps({ label: { type: String, default: () => t('common.save') }, loading: { type: Boolean, default: false } })
defineEmits(['click'])
</script>
