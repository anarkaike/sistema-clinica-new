<template>
  <div class="rounded-lg border border-neutral-200 p-4">
    <div class="flex items-center justify-between">
      <div class="text-sm">{{ label }}</div>
      <button class="h-8 px-3 rounded-md bg-neutral-100 text-sm">Enviar arquivo</button>
    </div>
    <div class="mt-3 h-32 rounded-md border border-dashed border-neutral-300 text-neutral-400 text-sm flex items-center justify-center">Nenhuma imagem enviada.</div>
  </div>
</template>

<script setup>
defineProps({ label: String })
</script>