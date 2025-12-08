<template>
  <GlobalButton v-bind="$attrs" :label="label" icon="Eye" color="blue" appearance="solid" :loading="loading" :onlyicon="onlyicon" @click="$emit('click')" />
</template>

<script setup>
import GlobalButton from './GlobalButton.vue'
defineProps({ label: { type: String, default: 'Visualizar' }, loading: { type: Boolean, default: false }, onlyicon: { type: Boolean, default: false } })
defineEmits(['click'])
</script>
