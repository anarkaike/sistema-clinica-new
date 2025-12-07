<template>
  <div class="bg-white rounded-[10px] border border-slate-200 shadow-[0_1px_1px_rgba(0,0,0,0.06)]">
    <div v-if="title || actions" class="px-3 py-1.5 border-b border-slate-200 flex items-center justify-between" :class="headerClass">
      <div class="text-sm font-medium flex items-center gap-2">
        <slot name="title">
          {{ title }}
        </slot>
      </div>
      <div><slot name="actions" /></div>
    </div>
    <div class="px-3 py-2"><slot /></div>
  </div>
</template>

<script setup>
defineProps({ title: String, actions: Boolean, headerClass: String })
</script>
