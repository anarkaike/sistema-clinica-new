<template>
  <div class="bg-white rounded-lg border border-neutral-200 shadow-sm">
    <div v-if="title || actions" class="px-4 py-3 border-b border-neutral-100 flex items-center justify-between">
      <div class="font-medium">{{ title }}</div>
      <div><slot name="actions" /></div>
    </div>
    <div class="p-4"><slot /></div>
  </div>
</template>

<script setup>
defineProps({ title: String, actions: Boolean })
</script>