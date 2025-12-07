<template>
  <GlobalButton :label="label" icon="Eye" color="blue" appearance="outline" :loading="loading" @click="$emit('click')" />
</template>

<script setup>
import GlobalButton from '../GlobalButton.vue'
defineProps({ label: { type: String, default: 'Visualizar' }, loading: { type: Boolean, default: false } })
defineEmits(['click'])
</script>

