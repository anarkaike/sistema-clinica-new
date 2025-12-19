<template>
  <GlobalButton v-bind="$attrs" :label="label" icon="Edit" color="green" :appearance="appearance" :loading="loading" @click="$emit('click')" />
</template>

<script setup>
import GlobalButton from './GlobalButton.vue'
defineProps({ label: { type: String, default: 'Salvar' }, loading: { type: Boolean, default: false }  , appearance: { type: String, default: 'solid' } })
defineEmits(['click'])
</script>
