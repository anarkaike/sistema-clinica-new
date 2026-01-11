<template>
  <img
    :src="src"
    :alt="alt"
    loading="lazy"
    decoding="async"
    v-bind="$attrs"
  />
</template>

<script setup lang="ts">
defineProps<{
  src: string
  alt: string
}>()
</script>
