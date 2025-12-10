<template>
  <div class="flex items-center justify-between mb-4">
    <div>
      <h2 class="text-2xl font-bold !mb-0 !pb-0" v-html="title"></h2>
      <div v-if="subtitle" class="text-neutral-500 text-sm" v-html="subtitle"></div>
    </div>
    <div class="flex items-center gap-2">
      <slot name="actions" />
    </div>
  </div>
</template>

<script setup>
defineProps({ title: { type: String, required: true }, subtitle: { type: String, default: '' } })
</script>

