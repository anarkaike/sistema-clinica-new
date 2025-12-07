<template>
  <span :class="['text-xs px-2 py-0.5 rounded-full font-medium',
    variant==='green' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
    : variant==='neutral' ? 'bg-neutral-100 text-neutral-700'
    : variant==='outline' ? 'border border-neutral-300 bg-neutral-50 text-neutral-800'
    : 'bg-violet-100 text-violet-700']"><slot /></span>
</template>

<script setup>
defineProps({ variant: { type: String, default: 'neutral' } })
</script>