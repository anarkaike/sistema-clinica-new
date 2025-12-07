<template>
  <div class="grid grid-cols-2 gap-3">
    <div v-for="s in stats" :key="s.key" class="flex items-center justify-between">
      <div class="flex items-center gap-2">
        <span class="h-2.5 w-2.5 rounded-full" :style="{ backgroundColor: s.color }"></span>
        <span class="text-sm text-neutral-700">{{ s.label }}</span>
      </div>
      <span class="text-sm text-neutral-900 font-medium">{{ s.value }}</span>
    </div>
  </div>
</template>

<script setup>
defineProps({ stats: Array })
</script>