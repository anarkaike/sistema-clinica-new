<template>
  <component :is="Resolved" v-bind="$attrs" />
</template>

<script setup>
import * as icons from 'lucide-vue-next'
import { computed } from 'vue'
const props = defineProps({ name: { type: String, required: true } })
const Resolved = computed(() => icons[props.name] || icons.Circle)
</script>