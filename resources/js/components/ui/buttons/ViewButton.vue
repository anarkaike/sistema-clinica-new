<template>
  <GlobalButton v-bind="$attrs" :label="label" icon="Fullscreen" :color="color" :appearance="appearance" :loading="loading" :onlyicon="onlyicon" @click="$emit('click')" />
</template>

<script setup>
import GlobalButton from './GlobalButton.vue'
defineProps({ 
  label: { type: String, default: 'Visualizar' }, 
  loading: { type: Boolean, default: false }, 
  onlyicon: { type: Boolean, default: false }, 
  appearance: { type: String, default: 'solid' } ,
  color: { type: String, default: 'slate' }
})
defineEmits(['click'])
</script>
