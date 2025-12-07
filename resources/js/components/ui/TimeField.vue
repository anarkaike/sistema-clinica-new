<template>
  <div>
    <label class="text-xs text-neutral-500">{{ label }}</label>
    <input type="time" class="mt-1 w-full h-9 rounded-md border border-neutral-300 px-3 text-sm" />
  </div>
</template>

<script setup>
defineProps({ label: String })
</script>