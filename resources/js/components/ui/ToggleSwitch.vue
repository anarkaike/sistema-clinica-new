<template>
  <button 
    v-bind="$attrs"
    @click="!loading && $emit('update:modelValue', !modelValue)" 
    :disabled="loading"
    :class="['h-6 w-11 rounded-full transition relative flex items-center', modelValue ? 'bg-violet-600' : 'bg-neutral-300', loading ? 'opacity-70 cursor-wait' : 'cursor-pointer']"
  >
    <span :class="['h-5 w-5 bg-white rounded-full absolute top-0.5 transition flex items-center justify-center', modelValue ? 'left-5' : 'left-0.5']">
      <svg v-if="loading" class="animate-spin h-3 w-3 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
    </span>
  </button>
</template>

<script setup>
defineProps({ modelValue: Boolean, loading: Boolean })
defineEmits(['update:modelValue'])
</script>