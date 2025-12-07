<template>
  <div class="space-y-3">
    <div v-for="(item, idx) in items" :key="getKey(item, idx)" class="rounded-lg border border-neutral-200 bg-white shadow-[0_1px_1px_rgba(0,0,0,0.06)]">
      <div class="flex items-start gap-3 px-4 py-3 cursor-pointer" data-expand="row" @click="toggle(idx)">
        <slot name="row" :item="item" :index="idx" :expanded="expandedIndex===idx" />
      </div>
      <div v-show="expandedIndex===idx" class="px-4 pb-4">
        <slot name="details" :item="item" :index="idx" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const props = defineProps({ items: { type: Array, default: () => [] }, keyField: { type: String, default: null } })
const expandedIndex = ref(-1)
function toggle(i){ expandedIndex.value = expandedIndex.value===i ? -1 : i }
function getKey(item, idx){ return props.keyField ? item[props.keyField] : idx }
</script>
