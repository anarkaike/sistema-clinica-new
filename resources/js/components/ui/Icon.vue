<template>
  <component :is="Resolved" v-bind="$attrs" />
</template>

<script setup>
import { logger } from '@/utils/logger'
// Otimização: Usar importação seletiva de ícones
import { icons } from '@utils/icons'
import { computed } from 'vue'

const props = defineProps({ name: { type: String, required: true } })

const Resolved = computed(() => {
  const icon = icons[props.name]
  if (!icon) {
    logger.warn(`Icon "${props.name}" not found! Available icons:`, Object.keys(icons).slice(0, 20))
    return icons.AlertCircle || icons.Circle
  }
  return icon
})
</script>
