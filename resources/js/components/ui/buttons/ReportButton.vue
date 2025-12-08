<template>
  <GlobalButton v-bind="$attrs" :label="label" icon="FileText" color="slate" appearance="outline" :loading="loading" :onlyicon="onlyicon" @click="$emit('click')" />
</template>

<script setup>
import GlobalButton from './GlobalButton.vue'
defineProps({ label: { type: String, default: 'Relatório' }, loading: { type: Boolean, default: false }, onlyicon: { type: Boolean, default: false } })
defineEmits(['click'])
</script>
