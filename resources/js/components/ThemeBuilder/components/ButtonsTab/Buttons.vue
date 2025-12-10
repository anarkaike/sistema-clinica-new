<template>
  <ButtonColorPaletteCard :appearance="appearance" :screenForm="screenForm" />
</template>

<script setup>
import ButtonColorPaletteCard from './ButtonColorPaletteCard.vue'
const screenForm = defineModel('screenForm', {
  type: Object,
  required: true,
  default: () =>({
    activeJson: 'partial',
    activeTheme: 'light',
    activeAppearance: 'solid'
  })
});
const configs = defineModel('configs', {
  type: [String, Object],
  required: true,
});
</script>
