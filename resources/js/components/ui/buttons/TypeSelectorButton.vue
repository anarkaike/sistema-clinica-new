<template>
  <GlobalButton :label="buttonLabel" icon="ListFilter" color="neutral" appearance="soft" popover caret>
    <template #popover>
      <div class="min-w-[240px]">
        <div class="space-y-1">
          <div
            v-for="t in types"
            :key="t.value"
            @click="selectPending(t)"
            :class="['px-3 py-1.5 rounded-lg cursor-pointer', isActive(t) ? 'bg-neutral-100' : 'hover:bg-neutral-100']"
          >
            <span class="text-sm">{{ t.label }}</span>
          </div>
        </div>
        <div class="flex justify-end gap-2 mt-2">
          <a-button size="middle" class="py-2 rounded-xl" @click="onClear">Limpar</a-button>
          <a-button type="primary" size="middle" class="py-2 rounded-xl" @click="apply">Aplicar</a-button>
        </div>
      </div>
    </template>
  </GlobalButton>
</template>

<script setup>
import GlobalButton from '../GlobalButton.vue'
import { computed, ref } from 'vue'
const props = defineProps({ label: { type: String, default: 'Selecionar tipo' }, value: { type: [String, Number], default: null }, types: { type: Array, default: () => [] } })
const emit = defineEmits(['select'])
const pendingKey = ref(props.value != null ? String(props.value) : null)
function selectPending(t){ pendingKey.value = String(t.value) }
function isActive(t){ return String(t.value) === String(pendingKey.value) }
function broadcastClose(){ if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('global-popover-open', { detail: `force-close-${Date.now()}` })) }
function onClear(){ pendingKey.value = null; emit('select', null); broadcastClose() }
function apply(){
  if (pendingKey.value != null) emit('select', pendingKey.value)
  // força fechar dropdown via broadcast global
  broadcastClose()
}
const currentLabel = computed(() => {
  const found = props.types.find(t => String(t.value) === String(props.value))
  return found?.label
})
const buttonLabel = computed(() => currentLabel.value ? currentLabel.value : props.label)
</script>
