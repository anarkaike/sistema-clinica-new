<template>
  <a-collapse v-model:activeKey="model" :accordion="accordion" :bordered="bordered" v-bind="attrs">
    <template #expandIcon="{ isActive }" v-if="expandIcon">
      <component :is="expandIcon" :is-active="isActive" />
    </template>
    <a-collapse-panel v-for="p in panels" :key="p.key" :header="p.header" :disabled="p.disabled" :collapsible="p.collapsible" :style="p.style">
      <slot :name="`panel-${p.key}`">{{ p.content }}</slot>
    </a-collapse-panel>
  </a-collapse>
</template>

<script setup>
import { computed, useAttrs } from 'vue'
const attrs = useAttrs()
const props = defineProps({
  activeKey: { type: [Array, String], default: () => [] },
  panels: { type: Array, default: () => [] },
  accordion: { type: Boolean, default: false },
  bordered: { type: Boolean, default: true },
  expandIcon: { type: [Object, Function, String], default: null },
})
const emit = defineEmits(['update:activeKey'])
const model = computed({ get(){ return props.activeKey }, set(v){ emit('update:activeKey', v) } })
</script>
