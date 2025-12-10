<template>
  <div :class="classes" role="alert"><slot /></div>
</template>

<script setup lang="ts">
const props = defineProps<{ variant?: 'success' | 'error' }>()
const classes = props.variant === 'success'
  ? 'p-3 rounded bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm'
  : 'p-3 rounded bg-rose-50 border border-rose-200 text-rose-700 text-sm'
</script>
