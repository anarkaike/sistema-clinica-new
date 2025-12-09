<template>
  <a-checkable-tag v-model:checked="model"><slot>{{ text }}</slot></a-checkable-tag>
</template>

<script setup>
import { computed } from 'vue'
const props = defineProps({ checked: { type: Boolean, default: false }, text: { type: String, default: '' } })
const emit = defineEmits(['update:checked'])
const model = computed({ get(){ return props.checked }, set(v){ emit('update:checked', v) } })
</script>
