<template>
  <div class="space-y-2">
    <div v-for="(it,i) in items" :key="i" class="flex items-center justify-between">
      <div class="text-sm text-neutral-700 truncate">{{ it.name }}</div>
      <div class="flex items-center gap-2">
        <div class="w-24 h-2 bg-neutral-200 rounded overflow-hidden">
          <div class="h-full bg-violet-500" :style="{ width: it.percent + '%' }"></div>
        </div>
        <div class="text-xs text-neutral-600">{{ it.hours }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({ date: Date, items: Array })
</script>