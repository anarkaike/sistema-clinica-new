<template>
  <div>
    <label class="text-xs text-neutral-500">{{ label }}</label>
    <div class="mt-1 flex items-center gap-2">
      <div class="h-9 w-12 rounded-md border border-neutral-300 bg-black"></div>
      <input class="flex-1 h-9 rounded-md border border-neutral-300 px-3 text-sm" placeholder="#000000" />
    </div>
  </div>
</template>

<script setup>
defineProps({ label: String })
</script>