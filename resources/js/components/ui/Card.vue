<template>
  <div class="bg-white rounded-2xl border border-neutral-200 shadow-[0_1px_1px_rgba(0,0,0,0.06)]">
    <div v-if="title || actions" class="px-5 py-3.5 border-b border-neutral-100 flex items-center justify-between">
      <div class="text-sm font-medium flex items-center gap-2">
        <slot name="title">
          {{ title }}
        </slot>
      </div>
      <div><slot name="actions" /></div>
    </div>
    <div class="p-4"><slot /></div>
  </div>
</template>

<script setup>
defineProps({ title: String, actions: Boolean })
</script>
