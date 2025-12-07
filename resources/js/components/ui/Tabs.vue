<template>
  <div>
    <div class="flex items-center gap-2 border-b border-neutral-200">
      <button
        v-for="it in items"
        :key="it.value"
        @click="$emit('update:value', it.value)"
        :class="['px-3 py-2 text-sm rounded-t', value===it.value ? 'bg-white border-x border-t border-neutral-200 -mb-px' : 'text-neutral-600 hover:text-neutral-800']"
      >{{ it.label }}</button>
    </div>
    <div class="mt-4">
      <slot />
    </div>
  </div>
</template>

<script setup>
defineProps({ items: Array, value: [String, Number] })
defineEmits(['update:value'])
</script>