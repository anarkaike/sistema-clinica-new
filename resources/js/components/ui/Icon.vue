<template>
  <component :is="Resolved" v-bind="$attrs" />
</template>

<script setup>
// Otimização: Usar importação seletiva de ícones
import { icons } from '@utils/icons'
import { computed } from 'vue'
const props = defineProps({ name: { type: String, required: true } })
const Resolved = computed(() => icons[props.name] || icons.Circle)
</script>
