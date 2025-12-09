<template>
  <div class="space-y-2.5">
    <ListCardItem
      v-for="(item, idx) in items"
      :key="getKey(item, idx)"
      :expanded="!!localExpanded[getKey(item, idx)]"
      @update:expanded="val => onChildToggle(getKey(item, idx), val)"
    >
      <template #default>
        <slot name="item" :item="item" :index="idx" />
      </template> 
      <template #actions>
        <slot name="item-actions" :item="item" :index="idx" />
      </template>
      <template #expanded>
        <slot name="item-expanded" :item="item" :index="idx" />
      </template>
    </ListCardItem>
  </div>
  </template>

<script setup>
import { reactive, watch } from 'vue'
import ListCardItem from '@components/lists/ListCardItem.vue'

const props = defineProps({
  items: { type: Array, default: () => [] },
  keyField: { type: String, default: 'id' },
  expandedMap: { type: Object, default: () => ({}) }
})
const emit = defineEmits(['update:expandedMap'])

const localExpanded = reactive({ ...props.expandedMap })
watch(() => props.expandedMap, v => { Object.keys(localExpanded).forEach(k => delete localExpanded[k]); Object.assign(localExpanded, v || {}) })

function getKey(item, idx){ return props.keyField ? item?.[props.keyField] ?? idx : idx }
function onChildToggle(key, val){ localExpanded[key] = val; emit('update:expandedMap', { ...localExpanded }) }
</script>

