<template>
  <a-form v-bind="attrs" :model="model" :rules="rules" :layout="layout">
    <slot />
  </a-form>
</template>

<script setup>
import { useAttrs } from 'vue'
const attrs = useAttrs()
const props = defineProps({
  model: { type: Object, default: () => ({}) },
  rules: { type: Object, default: () => ({}) },
  layout: { type: String, default: 'vertical' },
})
</script>
