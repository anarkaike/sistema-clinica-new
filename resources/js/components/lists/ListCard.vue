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
      <template #actions >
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
  expandedMap: { type: Object, default: () => ({}) },
  singleExpand: { type: Boolean, default: false },
  persistId: { type: String, default: '' },
  persistAuto: { type: Boolean, default: false },
})
const emit = defineEmits(['update:expandedMap'])

function getPath(){ try { return new URL(window.location.href).pathname || '' } catch { return '' } }
function normalizeKey(s){ return String(s || '').toLowerCase().trim().replace(/\s+/g, '-').replace(/[^a-z0-9-_]/g, '') }
const autoId = props.persistAuto ? `${getPath()}:${normalizeKey(String(props.keyField || ''))}` : ''
const STORE_KEY = (props.persistId || autoId) ? `ui:listcard:expanded:${props.persistId || autoId}` : null

const localExpanded = reactive({ ...props.expandedMap })
try {
  if (STORE_KEY) {
    const raw = localStorage.getItem(STORE_KEY)
    if (raw) {
      const saved = JSON.parse(raw)
      Object.assign(localExpanded, saved)
    }
  }
} catch {}

watch(() => props.expandedMap, v => { Object.keys(localExpanded).forEach(k => delete localExpanded[k]); Object.assign(localExpanded, v || {}) })

function persist(){ try { if (STORE_KEY) localStorage.setItem(STORE_KEY, JSON.stringify(localExpanded)) } catch {} }

function getKey(item, idx){ return props.keyField ? item?.[props.keyField] ?? idx : idx }
function onChildToggle(key, val){
  if (props.singleExpand && val) {
    Object.keys(localExpanded).forEach(k => { if (String(k) !== String(key)) localExpanded[k] = false })
  }
  localExpanded[key] = val
  emit('update:expandedMap', { ...localExpanded })
  persist()
}
</script>
