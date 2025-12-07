<template>
  <Card>
    <div class="space-y-2">
      <div class="flex items-start justify-between gap-3 cursor-pointer" @click="toggle">
        <div class="flex-1"><slot /></div>
        <div class="flex items-center gap-4">
          <slot name="actions" />
          <button class="text-sm text-neutral-900 hover:text-neutral-950 font-medium flex items-center gap-1" @click.stop="toggle">
            <Icon :name="expandedState ? 'ChevronUp' : 'ChevronDown'" class="w-4 h-4" />
            {{ expandedState ? 'Recolher' : 'Expandir' }}
          </button>
        </div>
      </div>
      <div v-if="expandedState" class="pt-2"><slot name="expanded" /></div>
    </div>
  </Card>
</template>

<script setup>
import Card from './Card.vue'
import Icon from './Icon.vue'
import { ref, watch } from 'vue'
const props = defineProps({ expanded: { type: Boolean, default: false } })
const emit = defineEmits(['update:expanded'])
const expandedState = ref(props.expanded)
watch(() => props.expanded, v => expandedState.value = v)
function toggle(){ expandedState.value = !expandedState.value; emit('update:expanded', expandedState.value) }
</script>

