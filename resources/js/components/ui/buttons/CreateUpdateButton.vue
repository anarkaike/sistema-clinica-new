<template>
  <GlobalButton v-bind="$attrs" :label="label" icon="Save" color="green" appearance="solid" :loading="loading" @click="$emit('click')" />
</template>

<script setup>
import GlobalButton from './GlobalButton.vue'
defineProps({ label: { type: String, default: 'Salvar' }, loading: { type: Boolean, default: false } })
defineEmits(['click'])
</script>
