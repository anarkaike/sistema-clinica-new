<template>
  <div class="flex flex-col md:flex-row items-center justify-between">
    <div>
      <h1 class="text-2xl font-bold">{{ title }}</h1>
      <div v-if="subtitle" class="text-neutral-500 dark:text-neutral-400 text-sm">{{ subtitle }}</div>
    </div>
    <div class="flex flex-col md:flex-row items-center gap-2 !text-right">
      <slot name="actions" />
    </div>
  </div>
</template>

<script setup>
defineProps({ title: { type: String, required: true }, subtitle: { type: String, default: '' } })
</script>
