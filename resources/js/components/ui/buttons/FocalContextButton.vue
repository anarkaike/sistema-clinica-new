<template>
  <GlobalButton v-bind="$attrs" :label="label" onlyicon icon="Info" color="yellow" :appearance="appearance" :loading="loading" @click="$emit('click')" />
</template>

<script setup>
import GlobalButton from './GlobalButton.vue'
defineProps({ label: { type: String, default: '' }, loading: { type: Boolean, default: false }, appearance: { type: String, default: 'ghost' } })
defineEmits(['click'])
</script>
