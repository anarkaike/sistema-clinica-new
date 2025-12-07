<template>
  <GlobalButton :label="label" icon="Save" color="green" appearance="outline" :loading="loading" @click="$emit('click')" />
</template>

<script setup>
import GlobalButton from '../GlobalButton.vue'
defineProps({ label: { type: String, default: 'Salvar' }, loading: { type: Boolean, default: false } })
defineEmits(['click'])
</script>
