<template>
  <button @click="$emit('update:modelValue', !modelValue)" :class="['h-6 w-11 rounded-full transition relative', modelValue ? 'bg-violet-600' : 'bg-neutral-300']">
    <span :class="['h-5 w-5 bg-white rounded-full absolute top-0.5 transition', modelValue ? 'left-5' : 'left-0.5']"></span>
  </button>
</template>

<script setup>
defineProps({ modelValue: Boolean })
defineEmits(['update:modelValue'])
</script>