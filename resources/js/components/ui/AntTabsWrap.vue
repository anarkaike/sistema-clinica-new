<template>
  <a-tabs v-model:activeKey="model" :tab-position="position" :size="size" :type="type" :animated="animated" :centered="centered" :style="styleObj">
    <a-tab-pane v-for="p in panes" :key="p.key" :tab="p.label" :disabled="p.disabled">{{ p.content }}</a-tab-pane>
  </a-tabs>
</template>

<script setup>
import { computed, useAttrs } from 'vue'
const attrs = useAttrs()
const props = defineProps({
  activeKey: { type: [String, Number], default: '1' },
  panes: { type: Array, default: () => [] },
  position: { type: String, default: 'top' },
  size: { type: String, default: 'default' },
  type: { type: String, default: 'line' },
  animated: { type: Boolean, default: true },
  centered: { type: Boolean, default: false },
})
const emit = defineEmits(['update:activeKey'])
const model = computed({ get(){ return props.activeKey }, set(v){ emit('update:activeKey', v) } })
const styleObj = computed(() => attrs.style || {})
</script>
