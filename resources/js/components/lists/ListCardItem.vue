<template>
  <Card :class="[ 'transition-transform duration-200 ease-out', expandedState ? 'shadow-[0_0_8px_rgba(0,0,0,0.12)] scale-[1.003]' : '' ]" :style="expandedState ? expandedStyle : null">
    <div class="space-y-2">
      <div class="flex items-start justify-between gap-3 cursor-pointer" @click="toggle">
        <div class="flex-1">
          <slot />
        </div>
        <div :class="['flex items-center justify-end flex-wrap gap-x-1 gap-y-0 basis-1/4 max-w-[25%]', actionsClass]" @click="stop">
          <slot name="actions" />
          <a-tooltip :title="expandedState ? 'Recolher detalhes' : 'Expandir detalhes'" placement="top" :mouseEnterDelay="0.2">
            <ViewButton appearance="ghost" @click="toggle" :label="expandedState ? 'Recolher' : 'Expandir'" />
          </a-tooltip>
        </div>
      </div>
      <div v-if="expandedState" :class="['pt-2', expandedClass]" @click="stop">
        <slot name="expanded" />
      </div>
    </div>
  </Card>

</template>

<script setup>
import Card from '@components/ui/Card.vue'
import ViewButton from '@components/ui/buttons/ViewButton.vue'
import { ref, watch, computed, onMounted } from 'vue'
const props = defineProps({ expanded: { type: Boolean, default: false }, actionsClass: { type: String, default: '' }, expandedClass: { type: String, default: '' } })
const emit = defineEmits(['update:expanded'])
const expandedState = ref(props.expanded)
watch(() => props.expanded, v => expandedState.value = v)
function toggle(){ expandedState.value = !expandedState.value; emit('update:expanded', expandedState.value) }
function stop(e){ try { e?.stopPropagation?.() } catch {} }

const isDark = ref(false)
onMounted(() => { isDark.value = typeof document !== 'undefined' ? document.documentElement.classList.contains('dark') : false })
const expandedStyle = computed(() => {
  const borderColor = isDark.value ? '#3f3f46' : '#cbd5e1'
  return { borderColor }
})
</script>
