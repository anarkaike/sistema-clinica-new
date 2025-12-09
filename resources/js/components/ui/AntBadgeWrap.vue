<template>
  <a-badge :count="dot ? undefined : count" :show-zero="showZero" :dot="dot" :status="status" :offset="offset" :overflow-count="overflowCount" :color="color">
    <slot />
  </a-badge>
</template>

<script setup>
defineProps({
  count: { type: Number, default: 0 },
  showZero: { type: Boolean, default: false },
  dot: { type: Boolean, default: false },
  status: { type: String, default: '' },
  offset: { type: Array, default: undefined },
  overflowCount: { type: Number, default: 99 },
  color: { type: String, default: undefined },
})
</script>
